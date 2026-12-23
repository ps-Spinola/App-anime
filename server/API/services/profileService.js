const users = require('../repositories/userRepository');
const favorites = require('../repositories/favoriteRepository');

const maximumAvatarBytes = 1024 * 1024;

async function getProfile(userId) { return users.findPublicById(userId); }

function imageMatchesMimeType(data, mimeType) {
  if (mimeType === 'image/jpeg') return data.length >= 3 && data[0] === 0xff && data[1] === 0xd8 && data[2] === 0xff;
  if (mimeType === 'image/png') return data.length >= 8 && data.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  return mimeType === 'image/webp' && data.length >= 12 && data.toString('ascii', 0, 4) === 'RIFF' && data.toString('ascii', 8, 12) === 'WEBP';
}

async function saveAvatar(userId, body) {
  const mimeType = body.mimeType;
  const base64 = body.base64;
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(mimeType) || typeof base64 !== 'string' || !/^[A-Za-z0-9+/]*={0,2}$/.test(base64)) {
    throw Object.assign(new Error('A imagem deve estar em JPEG, PNG ou WebP.'), { status: 400 });
  }
  const imageData = Buffer.from(base64, 'base64');
  if (!imageData.length || imageData.length > maximumAvatarBytes) throw Object.assign(new Error('A imagem deve ter até 1 MB.'), { status: 413 });
  if (!imageMatchesMimeType(imageData, mimeType)) throw Object.assign(new Error('O conteúdo da imagem não corresponde ao formato informado.'), { status: 400 });
  return users.setAvatar(userId, mimeType, imageData);
}

async function clearAvatar(userId) { return users.clearAvatar(userId); }
async function listFavorites(userId) { return favorites.listByUser(userId); }
function validateFavorite(body) {
  const kind = body.kind;
  const title = typeof body.title === 'string' ? body.title.trim() : '';
  if (!['anime', 'manga'].includes(kind) || !title || title.length > 180) throw Object.assign(new Error('Anime, tipo e título são obrigatórios.'), { status: 400 });
  return { kind, title };
}
async function addFavorite(userId, body) { const item = validateFavorite(body); await favorites.add(userId, item.kind, item.title); }
async function removeFavorite(userId, body) { const item = validateFavorite(body); await favorites.remove(userId, item.kind, item.title); }

module.exports = { getProfile, saveAvatar, clearAvatar, listFavorites, addFavorite, removeFavorite };
