import { request } from './api';
import { userFromApi, userToApi } from '../adapters/userAdapter';

export async function getUsers() {
  const data = await request('/users');
  return data.map(userFromApi);
}

export async function getUser(id) {
  return userFromApi(await request(`/users/${id}`));
}

export async function createUser(form) {
  return userFromApi(await request('/users', { method: 'POST', body: userToApi(form) }));
}

export async function updateUser(id, form) {
  return userFromApi(await request(`/users/${id}`, { method: 'PATCH', body: userToApi(form) }));
}

export function deleteUser(id) {
  return request(`/users/${id}`, { method: 'DELETE' });
}
