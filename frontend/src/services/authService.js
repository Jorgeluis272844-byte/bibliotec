import { request, tokenStorage } from './api';
import { userFromApi } from '../adapters/userAdapter';

// Guarda el token y regresa el usuario ya adaptado
function saveSession({ token, user }) {
  tokenStorage.set(token);
  return userFromApi(user);
}

export async function login(email, password) {
  return saveSession(await request('/auth/login', { method: 'POST', body: { email, password } }));
}

export async function register(form) {
  const body = { name: form.name.trim(), email: form.email.trim(), password: form.password };
  return saveSession(await request('/auth/register', { method: 'POST', body }));
}

export async function getCurrentUser() {
  return userFromApi(await request('/auth/me'));
}

export function logout() {
  tokenStorage.clear();
}

export function hasToken() {
  return Boolean(tokenStorage.get());
}
