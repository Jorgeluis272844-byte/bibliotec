import { request } from './api';
import { categoryFromApi, categoryToApi } from '../adapters/categoryAdapter';

export async function getCategories() {
  const data = await request('/categories');
  return data.map(categoryFromApi);
}

export async function getCategory(id) {
  return categoryFromApi(await request(`/categories/${id}`));
}

export async function createCategory(form) {
  return categoryFromApi(await request('/categories', { method: 'POST', body: categoryToApi(form) }));
}

export async function updateCategory(id, form) {
  return categoryFromApi(await request(`/categories/${id}`, { method: 'PATCH', body: categoryToApi(form) }));
}

export function deleteCategory(id) {
  return request(`/categories/${id}`, { method: 'DELETE' });
}
