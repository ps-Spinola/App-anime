const users = require('../services/userService');
const sessions = require('../repositories/sessionRepository');

const loginAttempts = new Map();

function rateLimitLogin(req, res, next) {
  const now = Date.now();
  const windowMs = 15 * 60 * 1000;
  const ip = req.ip || 'unknown';
  const current = loginAttempts.get(ip);
  const attempt = !current || now - current.startedAt >= windowMs ? { startedAt: now, count: 0 } : current;
  if (attempt.count >= 10) {
    res.set('Retry-After', '900');
    return res.status(429).json({ message: 'Muitas tentativas. Aguarde alguns minutos e tente novamente.' });
  }
  attempt.count += 1;
  loginAttempts.set(ip, attempt);
  if (loginAttempts.size > 1000) for (const [address, entry] of loginAttempts) if (now - entry.startedAt >= windowMs) loginAttempts.delete(address);
  return next();
}

async function register(req, res, next) {
  try { return res.status(201).json(await users.register(req.body || {})); }
  catch (error) { return next(error); }
}

async function login(req, res, next) {
  try {
    const result = await users.login(req.body || {});
    loginAttempts.delete(req.ip || 'unknown');
    return res.json(result);
  } catch (error) { return next(error); }
}

async function logout(req, res, next) {
  try { await sessions.remove(req.sessionId); return res.status(204).end(); }
  catch (error) { return next(error); }
}

module.exports = { register, login, logout, rateLimitLogin };
