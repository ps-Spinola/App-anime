const express = require('express');
const jwt = require('jsonwebtoken');
const sessions = require('./repositories/sessionRepository');
const auth = require('./controllers/authController');
const profile = require('./controllers/profileController');

const router = express.Router();

async function requireAuth(req, res, next) {
  const authorization = req.get('authorization') || '';
  const [scheme, token] = authorization.split(' ');
  if (scheme !== 'Bearer' || !token) return res.status(401).json({ message: 'Sessão inválida. Entre novamente.' });
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const active = await sessions.findActive(payload.sub, payload.jti);
    if (!active) return res.status(401).json({ message: 'Sessão inválida. Entre novamente.' });
    req.user = active;
    req.sessionId = active.session_id;
    return next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') return res.status(401).json({ message: 'Sessão inválida. Entre novamente.' });
    return next(error);
  }
}

router.get('/health', (req, res) => res.json({ status: 'ok' }));
router.post('/auth/register', auth.register);
router.post('/auth/login', auth.rateLimitLogin, auth.login);
router.delete('/auth/session', requireAuth, auth.logout);
router.get('/profile', requireAuth, profile.getProfile);
router.put('/profile/avatar', requireAuth, profile.saveAvatar);
router.delete('/profile/avatar', requireAuth, profile.clearAvatar);
router.get('/profile/favorites', requireAuth, profile.listFavorites);
router.put('/profile/favorites', requireAuth, profile.addFavorite);
router.delete('/profile/favorites', requireAuth, profile.removeFavorite);

module.exports = router;
