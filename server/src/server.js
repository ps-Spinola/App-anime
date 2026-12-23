const path = require('node:path');
const dotenv = require('dotenv');

dotenv.config({ path: path.resolve(__dirname, '../.env') });
dotenv.config({ path: path.resolve(__dirname, '../.env.teste') });

const pool = require('../API/repositories/connection');
const sessions = require('../API/repositories/sessionRepository');
const { createApi } = require('../API/api');

const host = process.env.HOST || '0.0.0.0';
const port = Number(process.env.PORT || 3000);
const jwtSecret = process.env.JWT_SECRET;

if (!jwtSecret || jwtSecret.length < 32) throw new Error('JWT_SECRET must contain at least 32 characters.');

async function startServer() {
  await pool.query('SELECT 1');
  console.log('MySQL conectado com sucesso.');
  await sessions.removeExpired();
  createApi().listen(port, host, () => console.log(`Animes World API listening on http://${host}:${port}`));
}

startServer().catch((error) => {
  console.error('Could not start API:', error.code || error.message);
  process.exitCode = 1;
});
