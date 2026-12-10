import { request } from './api';
import { bookFromApi, bookToApi } from '../adapters/bookAdapter';
import { loanFromApi } from '../adapters/loanAdapter';
import { pageFromApi } from '../adapters/paginationAdapter';

// filters: { search, category, available, page, limit }
export async function getBooks(filters = {}) {
  const response = await request('/books', { params: filters });
  return pageFromApi(response, bookFromApi);
}

export async function getBook(id) {
  return bookFromApi(await request(`/books/${id}`));
}

export async function getBookLoans(id) {
  const data = await request(`/books/${id}/loans`);
  return data.map(loanFromApi);
}

export async function createBook(form) {
  return bookFromApi(await request('/books', { method: 'POST', body: bookToApi(form) }));
}

export async function updateBook(id, form) {
  return bookFromApi(await request(`/books/${id}`, { method: 'PATCH', body: bookToApi(form) }));
}

export function deleteBook(id) {
  return request(`/books/${id}`, { method: 'DELETE' });
}
