const users = require('../services/userService');
const sessions = require('../repositories/sessionRepository');

const loginAttempts = new Map();
const registrationAttempts = new Map();

function createRateLimiter(store, limit, windowMs, message) {
  return (req, res, next) => {
    const now = Date.now();
    const ip = req.ip || 'unknown';
    const current = store.get(ip);
    if (!current && store.size >= 2000) {
      for (const [address, entry] of store) {
        if (now - entry.startedAt >= windowMs) store.delete(address);
      }
      if (store.size >= 2000) {
        return res.status(503).json({ message: 'Serviço temporariamente ocupado. Tente novamente em alguns minutos.' });
      }
    }
    const attempt = !current || now - current.startedAt >= windowMs
      ? { startedAt: now, count: 0 }
      : current;

    if (attempt.count >= limit) {
      const retryAfter = Math.max(1, Math.ceil((windowMs - (now - attempt.startedAt)) / 1000));
      res.set('Retry-After', String(retryAfter));
      return res.status(429).json({ message });
    }

    attempt.count += 1;
    store.set(ip, attempt);
    if (store.size > 1000) {
      for (const [address, entry] of store) {
        if (now - entry.startedAt >= windowMs) store.delete(address);
      }
    }
    return next();
  };
}

const rateLimitLogin = createRateLimiter(
  loginAttempts,
  10,
  15 * 60 * 1000,
  'Muitas tentativas. Aguarde alguns minutos e tente novamente.',
);
const rateLimitRegister = createRateLimiter(
  registrationAttempts,
  5,
  60 * 60 * 1000,
  'Muitas tentativas de cadastro. Aguarde uma hora e tente novamente.',
);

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

module.exports = { register, login, logout, rateLimitLogin, rateLimitRegister };
