import { request } from './api';
import { loanFromApi, loanToApi } from '../adapters/loanAdapter';
import { pageFromApi } from '../adapters/paginationAdapter';

// filters: { status, user, book, page, limit }
export async function getLoans(filters = {}) {
  const response = await request('/loans', { params: filters });
  return pageFromApi(response, loanFromApi);
}

export async function getLoan(id) {
  return loanFromApi(await request(`/loans/${id}`));
}

export async function createLoan(form) {
  return loanFromApi(await request('/loans', { method: 'POST', body: loanToApi(form) }));
}

export async function updateLoanDueDate(id, dueDate) {
  const body = { dueDate: new Date(`${dueDate}T23:59:00`).toISOString() };
  return loanFromApi(await request(`/loans/${id}`, { method: 'PATCH', body }));
}

export async function returnLoan(id) {
  return loanFromApi(await request(`/loans/${id}/return`, { method: 'PATCH' }));
}

export function deleteLoan(id) {
  return request(`/loans/${id}`, { method: 'DELETE' });
}
