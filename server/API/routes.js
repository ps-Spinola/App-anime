const express = require('express');
const userService = require('./services/userService');
const auth = require('./controllers/authController');
const profile = require('./controllers/profileController');

const router = express.Router();

async function requireAuth(req, res, next) {
  const authorization = req.get('authorization') || '';
  const match = /^Bearer\s+([^\s]+)$/i.exec(authorization);
  if (!match || match[1].length > 4096) return res.status(401).json({ message: 'SessÃ£o invÃ¡lida. Entre novamente.' });
  try {
    const session = await userService.authenticate(match[1]);
    req.user = session.row;
    req.sessionId = session.sessionId;
    return next();
  } catch (error) {
    if (error.status === 401) return res.status(401).json({ message: error.message });
    return next(error);
  }
}

router.get('/health', (req, res) => res.json({ status: 'ok' }));
router.post('/auth/register', auth.rateLimitRegister, auth.register);
router.post('/auth/login', auth.rateLimitLogin, auth.login);
router.delete('/auth/session', requireAuth, auth.logout);
router.get('/profile', requireAuth, profile.getProfile);
router.put('/profile/avatar', requireAuth, profile.saveAvatar);
router.delete('/profile/avatar', requireAuth, profile.clearAvatar);
router.get('/profile/favorites', requireAuth, profile.listFavorites);
router.put('/profile/favorites', requireAuth, profile.addFavorite);
router.delete('/profile/favorites', requireAuth, profile.removeFavorite);

module.exports = router;
