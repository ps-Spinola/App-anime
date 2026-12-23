const { randomUUID } = require('node:crypto');
const pool = require('./connection');

async function create(userId, executor = pool) {
  const sessionId = randomUUID();
  await executor.execute(
    'INSERT INTO sessions (id, user_id, expires_at) VALUES (?, ?, DATE_ADD(UTC_TIMESTAMP(), INTERVAL 12 HOUR))',
    [sessionId, userId],
  );
  return sessionId;
}

async function findActive(userId, sessionId) {
  const [rows] = await pool.execute(
    `SELECT users.id, users.first_name, users.last_name, users.email,
            users.avatar_mime_type, users.avatar_data, sessions.id AS session_id
     FROM users INNER JOIN sessions ON sessions.user_id = users.id
     WHERE users.id = ? AND sessions.id = ? AND sessions.expires_at > UTC_TIMESTAMP()`,
    [userId, sessionId],
  );
  return rows[0] || null;
}

async function remove(sessionId) {
  await pool.execute('DELETE FROM sessions WHERE id = ?', [sessionId]);
}

async function removeExpired() {
  await pool.execute('DELETE FROM sessions WHERE expires_at <= UTC_TIMESTAMP()');
}

module.exports = { create, findActive, remove, removeExpired };
