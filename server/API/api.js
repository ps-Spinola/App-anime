const express = require('express');
const router = require('./routes');

function ipv4ToInteger(address) {
  const normalized = address.replace(/^::ffff:/i, '');
  const parts = normalized.split('.');
  if (parts.length !== 4 || parts.some((part) => !/^\d{1,3}$/.test(part) || Number(part) > 255)) return null;
  return parts.reduce((value, part) => ((value << 8) | Number(part)) >>> 0, 0);
}

function isAddressAllowed(address, cidr) {
  const [network, prefixText] = cidr.trim().split('/');
  if (!network || !prefixText) return false;
  if (network === '::1' && prefixText === '128') return address === '::1' || address === '::ffff:127.0.0.1';
  const clientValue = ipv4ToInteger(address);
  const networkValue = ipv4ToInteger(network);
  const prefix = Number(prefixText);
  if (clientValue === null || networkValue === null || !Number.isInteger(prefix) || prefix < 0 || prefix > 32) return false;
  const mask = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
  return (clientValue & mask) === (networkValue & mask);
}

function createApi() {
  const app = express();
  const allowedCidrs = (process.env.API_ALLOWED_CIDRS || '127.0.0.1/32,::1/128')
    .split(',')
    .map((cidr) => cidr.trim())
    .filter(Boolean);
  app.disable('x-powered-by');
  app.disable('etag');
  app.set('trust proxy', false);
  app.use((req, res, next) => {
    res.set({
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      'X-DNS-Prefetch-Control': 'off',
      'X-Download-Options': 'noopen',
      'X-Permitted-Cross-Domain-Policies': 'none',
      'Origin-Agent-Cluster': '?1',
      'Cross-Origin-Opener-Policy': 'same-origin',
      'Referrer-Policy': 'no-referrer',
      'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
      'Cross-Origin-Resource-Policy': 'same-origin',
      'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'; base-uri 'none'",
      'Cache-Control': 'no-store',
    });
    if (req.secure) res.set('Strict-Transport-Security', 'max-age=15552000');
    next();
  });
  app.use((req, res, next) => {
    const address = (req.ip || '').toLowerCase();
    if (!allowedCidrs.some((cidr) => isAddressAllowed(address, cidr))) {
      return res.status(403).json({ message: 'Este dispositivo não está autorizado a acessar a API.' });
    }
    return next();
  });
  app.use(express.json({ limit: '2mb' }));
  app.use((req, res, next) => {
    res.on('finish', () => console.log(`${req.method} ${req.path} ${res.statusCode}`));
    next();
  });
  app.use('/api', router);
  app.use((error, req, res, next) => {
    if (res.headersSent) return next(error);
    console.error('API request failed:', error.code || error.name || 'unknown error');
    const safeStatuses = new Set([400, 401, 403, 404, 409, 413, 415, 422, 429]);
    const status = safeStatuses.has(error.status) ? error.status : 500;
    const message = status === 500 ? 'Não foi possível concluir a solicitação.' : error.message;
    return res.status(status).json({ message });
  });
  return app;
}

module.exports = { createApi };
