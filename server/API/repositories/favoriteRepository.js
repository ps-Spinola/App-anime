const pool = require('./connection');

async function listByUser(userId) {
  const [rows] = await pool.execute(
    'SELECT media_type AS kind, title FROM favorites WHERE user_id = ? ORDER BY created_at DESC',
    [userId],
  );
  return rows;
}

async function add(userId, kind, title) {
  await pool.execute('INSERT IGNORE INTO favorites (user_id, media_type, title) VALUES (?, ?, ?)', [userId, kind, title]);
}

async function remove(userId, kind, title) {
  await pool.execute('DELETE FROM favorites WHERE user_id = ? AND media_type = ? AND title = ?', [userId, kind, title]);
}

module.exports = { listByUser, add, remove };
