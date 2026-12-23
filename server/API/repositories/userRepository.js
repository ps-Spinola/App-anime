const pool = require('./connection');

async function findByEmail(email) {
  const [rows] = await pool.execute(
    'SELECT id, first_name, last_name, email, password_hash, avatar_mime_type, avatar_data FROM users WHERE email = ?',
    [email],
  );
  return rows[0] || null;
}

async function findPublicById(id, executor = pool) {
  const [rows] = await executor.execute(
    'SELECT id, first_name, last_name, email, avatar_mime_type, avatar_data FROM users WHERE id = ?',
    [id],
  );
  return rows[0] || null;
}

async function create({ firstName, lastName, email, passwordHash }, executor = pool) {
  const [result] = await executor.execute(
    'INSERT INTO users (first_name, last_name, email, password_hash) VALUES (?, ?, ?, ?)',
    [firstName, lastName, email, passwordHash],
  );
  return result.insertId;
}

async function setAvatar(userId, mimeType, imageData) {
  await pool.execute('UPDATE users SET avatar_mime_type = ?, avatar_data = ? WHERE id = ?', [mimeType, imageData, userId]);
  return findPublicById(userId);
}

async function clearAvatar(userId) {
  await pool.execute('UPDATE users SET avatar_mime_type = NULL, avatar_data = NULL WHERE id = ?', [userId]);
  return findPublicById(userId);
}

module.exports = { findByEmail, findPublicById, create, setAvatar, clearAvatar };
