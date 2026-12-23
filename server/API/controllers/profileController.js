const authService = require('../services/userService');
const profile = require('../services/profileService');

async function getProfile(req, res, next) {
  try { return res.json({ user: authService.publicUser(await profile.getProfile(req.user.id)) }); }
  catch (error) { return next(error); }
}
async function saveAvatar(req, res, next) {
  try { return res.json({ user: authService.publicUser(await profile.saveAvatar(req.user.id, req.body || {})) }); }
  catch (error) { return next(error); }
}
async function clearAvatar(req, res, next) {
  try { return res.json({ user: authService.publicUser(await profile.clearAvatar(req.user.id)) }); }
  catch (error) { return next(error); }
}
async function listFavorites(req, res, next) {
  try { return res.json({ favorites: await profile.listFavorites(req.user.id) }); }
  catch (error) { return next(error); }
}
async function addFavorite(req, res, next) {
  try { await profile.addFavorite(req.user.id, req.body || {}); return res.status(204).end(); }
  catch (error) { return next(error); }
}
async function removeFavorite(req, res, next) {
  try { await profile.removeFavorite(req.user.id, req.body || {}); return res.status(204).end(); }
  catch (error) { return next(error); }
}

module.exports = { getProfile, saveAvatar, clearAvatar, listFavorites, addFavorite, removeFavorite };
