const fs = require('node:fs');
const http = require('node:http');
const https = require('node:https');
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
const tlsKeyPath = process.env.TLS_KEY_PATH;
const tlsCertPath = process.env.TLS_CERT_PATH;

if (!process.env.MYSQL_USER || !process.env.MYSQL_PASSWORD) throw new Error('MYSQL_USER and MYSQL_PASSWORD must be configured.');
if (!jwtSecret || jwtSecret.length < 32 || jwtSecret.startsWith('replace-with-')) {
  throw new Error('Set a unique random JWT_SECRET with at least 32 characters.');
}
if (Boolean(tlsKeyPath) !== Boolean(tlsCertPath)) throw new Error('TLS_KEY_PATH and TLS_CERT_PATH must be configured together.');
if (process.env.NODE_ENV === 'production' && !tlsKeyPath) {
  throw new Error('Production mode requires TLS_KEY_PATH and TLS_CERT_PATH.');
}

async function startServer() {
  await pool.query('SELECT 1');
  console.log('MySQL conectado com sucesso.');
  await sessions.removeExpired();
  const app = createApi();
  const server = tlsKeyPath
    ? https.createServer({ key: fs.readFileSync(path.resolve(tlsKeyPath)), cert: fs.readFileSync(path.resolve(tlsCertPath)) }, app)
    : http.createServer(app);
  const protocol = tlsKeyPath ? 'https' : 'http';
  server.listen(port, host, () => console.log(`Animes World API listening on ${protocol}://${host}:${port}`));
}

startServer().catch((error) => {
  console.error('Could not start API:', error.code || error.message);
  process.exitCode = 1;
});
