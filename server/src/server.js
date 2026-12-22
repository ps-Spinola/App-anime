require('dotenv').config();

const bcrypt = require('bcryptjs');
const cors = require('cors');
const express = require('express');
const { randomUUID } = require('node:crypto');
const jwt = require('jsonwebtoken');
const mysql = require('mysql2/promise');

const app = express();
const host = process.env.HOST || '0.0.0.0';
const port = Number(process.env.PORT || 3000);
const jwtSecret = process.env.JWT_SECRET;
const maximumAvatarBytes = 1024 * 1024;
const loginAttempts = new Map();

if (!jwtSecret || jwtSecret.length < 32) {
  throw new Error('JWT_SECRET must contain at least 32 characters.');
}

const pool = mysql.createPool({
  host: process.env.MYSQL_HOST || '127.0.0.1',
  port: Number(process.env.MYSQL_PORT || 3306),
  user: process.env.MYSQL_USER,
  password: process.env.MYSQL_PASSWORD,
  database: process.env.MYSQL_DATABASE || 'animes_world',
  waitForConnections: true,
  connectionLimit: 8,
  charset: 'utf8mb4',
});

app.disable('x-powered-by');
app.use(cors({ origin: true }));
app.use(express.json({ limit: '2mb' }));

function normalizeEmail(value) {
  return typeof value === 'string' ? value.trim().toLowerCase() : '';
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 254;
}

function publicUser(row) {
  return {
    id: String(row.id),
    firstName: row.first_name,
    lastName: row.last_name,
    email: row.email,
    avatar: row.avatar_data
      ? `data:${row.avatar_mime_type};base64,${row.avatar_data.toString('base64')}`
      : null,
  };
}

async function createSession(userId, executor = pool) {
  const sessionId = randomUUID();
  await executor.execute(
    'INSERT INTO sessions (id, user_id, expires_at) VALUES (?, ?, DATE_ADD(UTC_TIMESTAMP(), INTERVAL 12 HOUR))',
    [sessionId, userId],
  );
  const token = jwt.sign({}, jwtSecret, {
    subject: String(userId),
    jwtid: sessionId,
    expiresIn: '12h',
  });
  return token;
}

async function requireAuth(req, res, next) {
  const authorization = req.get('authorization') || '';
  const [scheme, token] = authorization.split(' ');
  if (scheme !== 'Bearer' || !token) {
    return res.status(401).json({ message: 'Sessão inválida. Entre novamente.' });
  }

  let payload;
  try {
    payload = jwt.verify(token, jwtSecret);
  } catch {
    return res.status(401).json({ message: 'Sessão inválida. Entre novamente.' });
  }

  try {
    const [rows] = await pool.execute(
      `SELECT users.id, users.first_name, users.last_name, users.email,
              users.avatar_mime_type, users.avatar_data, sessions.id AS session_id
       FROM users
       INNER JOIN sessions ON sessions.user_id = users.id
       WHERE users.id = ? AND sessions.id = ? AND sessions.expires_at > UTC_TIMESTAMP()`,
      [payload.sub, payload.jti],
    );
    if (!rows.length) return res.status(401).json({ message: 'Sessão inválida. Entre novamente.' });
    req.user = rows[0];
    req.sessionId = rows[0].session_id;
    return next();
  } catch (error) {
    return next(error);
  }
}

function rateLimitLogin(req, res, next) {
  const now = Date.now();
  const windowMs = 15 * 60 * 1000;
  const ip = req.ip || 'unknown';
  const current = loginAttempts.get(ip);
  const attempt = !current || now - current.startedAt >= windowMs
    ? { startedAt: now, count: 0 }
    : current;

  if (attempt.count >= 10) {
    res.set('Retry-After', '900');
    return res.status(429).json({ message: 'Muitas tentativas. Aguarde alguns minutos e tente novamente.' });
  }

  attempt.count += 1;
  loginAttempts.set(ip, attempt);
  if (loginAttempts.size > 1000) {
    for (const [address, entry] of loginAttempts) {
      if (now - entry.startedAt >= windowMs) loginAttempts.delete(address);
    }
  }
  return next();
}

function imageMatchesMimeType(data, mimeType) {
  if (mimeType === 'image/jpeg') return data.length >= 3 && data[0] === 0xff && data[1] === 0xd8 && data[2] === 0xff;
  if (mimeType === 'image/png') return data.length >= 8 && data.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  return mimeType === 'image/webp'
    && data.length >= 12
    && data.toString('ascii', 0, 4) === 'RIFF'
    && data.toString('ascii', 8, 12) === 'WEBP';
}

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

app.post('/api/auth/register', async (req, res, next) => {
  try {
    const body = req.body || {};
    const firstName = typeof body.firstName === 'string' ? body.firstName.trim() : '';
    const lastName = typeof body.lastName === 'string' ? body.lastName.trim() : '';
    const email = normalizeEmail(body.email);
    const password = typeof body.password === 'string' ? body.password : '';

    if (!firstName || firstName.length > 80 || !lastName || lastName.length > 80) {
      return res.status(400).json({ message: 'Informe nome e sobrenome válidos.' });
    }
    if (!isValidEmail(email)) return res.status(400).json({ message: 'Informe um e-mail válido.' });
    if (password.length < 8 || Buffer.byteLength(password, 'utf8') > 72) {
      return res.status(400).json({ message: 'A senha deve ter de 8 a 72 bytes.' });
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const connection = await pool.getConnection();
    try {
      await connection.beginTransaction();
      const [result] = await connection.execute(
        'INSERT INTO users (first_name, last_name, email, password_hash) VALUES (?, ?, ?, ?)',
        [firstName, lastName, email, passwordHash],
      );
      const [rows] = await connection.execute(
        'SELECT id, first_name, last_name, email, avatar_mime_type, avatar_data FROM users WHERE id = ?',
        [result.insertId],
      );
      const token = await createSession(result.insertId, connection);
      await connection.commit();
      return res.status(201).json({ token, user: publicUser(rows[0]) });
    } catch (error) {
      await connection.rollback();
      if (error.code === 'ER_DUP_ENTRY') {
        return res.status(409).json({ message: 'Não foi possível criar a conta com esses dados.' });
      }
      return next(error);
    } finally {
      connection.release();
    }
  } catch (error) {
    return next(error);
  }
});

app.post('/api/auth/login', rateLimitLogin, async (req, res, next) => {
  try {
    const body = req.body || {};
    const email = normalizeEmail(body.email);
    const password = typeof body.password === 'string' ? body.password : '';
    const [rows] = await pool.execute(
      'SELECT id, first_name, last_name, email, password_hash, avatar_mime_type, avatar_data FROM users WHERE email = ?',
      [email],
    );
    const user = rows[0];
    const passwordMatches = user ? await bcrypt.compare(password, user.password_hash) : false;
    if (!passwordMatches) {
      return res.status(401).json({ message: 'E-mail ou senha inválidos.' });
    }
    loginAttempts.delete(req.ip || 'unknown');
    const token = await createSession(user.id);
    return res.json({ token, user: publicUser(user) });
  } catch (error) {
    return next(error);
  }
});

app.get('/api/profile', requireAuth, (req, res) => res.json({ user: publicUser(req.user) }));

app.delete('/api/auth/session', requireAuth, async (req, res, next) => {
  try {
    await pool.execute('DELETE FROM sessions WHERE id = ?', [req.sessionId]);
    return res.status(204).end();
  } catch (error) {
    return next(error);
  }
});

app.put('/api/profile/avatar', requireAuth, async (req, res, next) => {
  try {
    const body = req.body || {};
    const mimeType = body.mimeType;
    const base64 = body.base64;
    const allowedMimeTypes = new Set(['image/jpeg', 'image/png', 'image/webp']);
    if (!allowedMimeTypes.has(mimeType) || typeof base64 !== 'string' || !/^[A-Za-z0-9+/]*={0,2}$/.test(base64)) {
      return res.status(400).json({ message: 'A imagem deve estar em JPEG, PNG ou WebP.' });
    }
    const imageData = Buffer.from(base64, 'base64');
    if (!imageData.length || imageData.length > maximumAvatarBytes) {
      return res.status(413).json({ message: 'A imagem deve ter até 1 MB.' });
    }
    if (!imageMatchesMimeType(imageData, mimeType)) {
      return res.status(400).json({ message: 'O conteúdo da imagem não corresponde ao formato informado.' });
    }

    await pool.execute(
      'UPDATE users SET avatar_mime_type = ?, avatar_data = ? WHERE id = ?',
      [mimeType, imageData, req.user.id],
    );
    const [rows] = await pool.execute(
      'SELECT id, first_name, last_name, email, avatar_mime_type, avatar_data FROM users WHERE id = ?',
      [req.user.id],
    );
    return res.json({ user: publicUser(rows[0]) });
  } catch (error) {
    return next(error);
  }
});

app.delete('/api/profile/avatar', requireAuth, async (req, res, next) => {
  try {
    await pool.execute('UPDATE users SET avatar_mime_type = NULL, avatar_data = NULL WHERE id = ?', [req.user.id]);
    const [rows] = await pool.execute(
      'SELECT id, first_name, last_name, email, avatar_mime_type, avatar_data FROM users WHERE id = ?',
      [req.user.id],
    );
    return res.json({ user: publicUser(rows[0]) });
  } catch (error) {
    return next(error);
  }
});

app.get('/api/profile/favorites', requireAuth, async (req, res, next) => {
  try {
    const [rows] = await pool.execute(
      'SELECT media_type AS kind, title FROM favorites WHERE user_id = ? ORDER BY created_at DESC',
      [req.user.id],
    );
    return res.json({ favorites: rows });
  } catch (error) {
    return next(error);
  }
});

app.put('/api/profile/favorites', requireAuth, async (req, res, next) => {
  try {
    const body = req.body || {};
    const kind = body.kind;
    const title = typeof body.title === 'string' ? body.title.trim() : '';
    if (!['anime', 'manga'].includes(kind) || !title || title.length > 180) {
      return res.status(400).json({ message: 'Anime, tipo e título são obrigatórios.' });
    }
    await pool.execute(
      'INSERT IGNORE INTO favorites (user_id, media_type, title) VALUES (?, ?, ?)',
      [req.user.id, kind, title],
    );
    return res.status(204).end();
  } catch (error) {
    return next(error);
  }
});

app.delete('/api/profile/favorites', requireAuth, async (req, res, next) => {
  try {
    const body = req.body || {};
    const kind = body.kind;
    const title = typeof body.title === 'string' ? body.title.trim() : '';
    if (!['anime', 'manga'].includes(kind) || !title || title.length > 180) {
      return res.status(400).json({ message: 'Anime, tipo e título são obrigatórios.' });
    }
    await pool.execute(
      'DELETE FROM favorites WHERE user_id = ? AND media_type = ? AND title = ?',
      [req.user.id, kind, title],
    );
    return res.status(204).end();
  } catch (error) {
    return next(error);
  }
});

app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);
  console.error('API request failed:', error.code || error.name || 'unknown error');
  return res.status(500).json({ message: 'Não foi possível concluir a solicitação.' });
});

async function startServer() {
  await pool.query('SELECT 1');
  await pool.execute('DELETE FROM sessions WHERE expires_at <= UTC_TIMESTAMP()');
  app.listen(port, host, () => {
    console.log(`Animes World API listening on http://${host}:${port}`);
  });
}

startServer().catch((error) => {
  console.error('Could not start API:', error.code || error.message);
  process.exitCode = 1;
});
