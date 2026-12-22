const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000/api';

export class AuthApiError extends Error {
  constructor(message, status = 0) {
    super(message);
    this.name = 'AuthApiError';
    this.status = status;
  }
}

async function request(path, { method = 'GET', token, body } = {}) {
  let response;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      signal: controller.signal,
      headers: {
        Accept: 'application/json',
        ...(body ? { 'Content-Type': 'application/json' } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      ...(body ? { body: JSON.stringify(body) } : {}),
    });
  } catch {
    throw new AuthApiError('Não foi possível acessar a API. Verifique se o servidor está ligado e se o endereço de rede está correto.');
  } finally {
    clearTimeout(timeout);
  }

  if (response.status === 204) return null;

  const result = await response.json().catch(() => null);
  if (!response.ok) {
    throw new AuthApiError(result?.message || 'Não foi possível concluir a solicitação.', response.status);
  }
  if (!result || typeof result !== 'object') {
    throw new AuthApiError('A API retornou uma resposta inesperada.');
  }
  return result;
}

export function registerAccount(details) {
  return request('/auth/register', { method: 'POST', body: details });
}

export function signIn(credentials) {
  return request('/auth/login', { method: 'POST', body: credentials });
}

export async function getProfile(token) {
  const response = await request('/profile', { token });
  return response.user;
}

export async function saveProfileAvatar(token, image) {
  const response = await request('/profile/avatar', {
    method: 'PUT',
    token,
    body: image,
  });
  return response.user;
}

export function signOut(token) {
  return request('/auth/session', { method: 'DELETE', token });
}

export async function getFavorites(token) {
  const response = await request('/profile/favorites', { token });
  return response.favorites;
}

export function addFavorite(token, favorite) {
  return request('/profile/favorites', { method: 'PUT', token, body: favorite });
}

export function removeFavorite(token, favorite) {
  return request('/profile/favorites', { method: 'DELETE', token, body: favorite });
}
