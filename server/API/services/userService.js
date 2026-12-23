const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../repositories/connection');
const users = require('../repositories/userRepository');
const sessions = require('../repositories/sessionRepository');

const dummyPasswordHash = bcrypt.hashSync('not-a-valid-animes-world-account-password', 12);

function normalizeEmail(value) {
  return typeof value === 'string' ? value.trim().toLowerCase() : '';
}

function publicUser(row) {
  return {
    id: String(row.id),
    firstName: row.first_name,
    lastName: row.last_name,
    email: row.email,
    avatar: row.avatar_data ? `data:${row.avatar_mime_type};base64,${row.avatar_data.toString('base64')}` : null,
  };
}

function createToken(userId, sessionId) {
  return jwt.sign({}, process.env.JWT_SECRET, {
    subject: String(userId),
    jwtid: sessionId,
    expiresIn: '12h',
    algorithm: 'HS256',
  });
}

function duplicateEmailError() {
  return Object.assign(new Error('Este e-mail já está cadastrado. Entre na sua conta ou use outro e-mail.'), { status: 409 });
}

async function register(body) {
  const firstName = typeof body.firstName === 'string' ? body.firstName.trim() : '';
  const lastName = typeof body.lastName === 'string' ? body.lastName.trim() : '';
  const email = normalizeEmail(body.email);
  const password = typeof body.password === 'string' ? body.password : '';
  if (!firstName || firstName.length > 80 || !lastName || lastName.length > 80) throw Object.assign(new Error('Informe nome e sobrenome vÃ¡lidos.'), { status: 400 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) throw Object.assign(new Error('Informe um e-mail vÃ¡lido.'), { status: 400 });
  if (await users.findByEmail(email)) throw duplicateEmailError();
  const meetsPasswordRequirements = password.length >= 8
    && /[A-Z]/.test(password)
    && /[a-z]/.test(password)
    && /[0-9]/.test(password)
    && /[^A-Za-z0-9\s]/.test(password);
  if (!meetsPasswordRequirements) {
    throw Object.assign(new Error('Use 8 ou mais caracteres, com maiúscula, minúscula, número e símbolo.'), { status: 400 });
  }
  if (Buffer.byteLength(password, 'utf8') > 72) {
    throw Object.assign(new Error('A senha não pode ultrapassar 72 bytes.'), { status: 400 });
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();
    const userId = await users.create({ firstName, lastName, email, passwordHash }, connection);
    const user = await users.findPublicById(userId, connection);
    const sessionId = await sessions.create(userId, connection);
    await connection.commit();
    return { token: createToken(userId, sessionId), user: publicUser(user) };
  } catch (error) {
    await connection.rollback();
    if (error.code === 'ER_DUP_ENTRY') throw duplicateEmailError();
    throw error;
  } finally {
    connection.release();
  }
}

async function login(body) {
  const user = await users.findByEmail(normalizeEmail(body.email));
  const password = typeof body.password === 'string' ? body.password : '';
  const passwordFitsBcrypt = Buffer.byteLength(password, 'utf8') <= 72;
  const comparisonHash = user && passwordFitsBcrypt ? user.password_hash : dummyPasswordHash;
  const comparisonPassword = passwordFitsBcrypt ? password : 'invalid-password-length';
  const matches = await bcrypt.compare(comparisonPassword, comparisonHash);
  if (!user || !passwordFitsBcrypt || !matches) throw Object.assign(new Error('E-mail ou senha invÃ¡lidos.'), { status: 401 });
  const sessionId = await sessions.create(user.id);
  return { token: createToken(user.id, sessionId), user: publicUser(user) };
}

async function authenticate(token) {
  let payload;
  try { payload = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ['HS256'] }); }
  catch { throw Object.assign(new Error('SessÃ£o invÃ¡lida. Entre novamente.'), { status: 401 }); }
  const row = await sessions.findActive(payload.sub, payload.jti);
  if (!row) throw Object.assign(new Error('SessÃ£o invÃ¡lida. Entre novamente.'), { status: 401 });
  return { row, sessionId: row.session_id };
}

module.exports = { register, login, authenticate, publicUser };
