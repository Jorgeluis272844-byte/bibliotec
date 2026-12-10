// El estado "vencido" lo calcula la API (isOverdue); aquí lo juntamos en un solo campo
export function loanFromApi(api) {
  let status = api.status;
  if (api.status === 'activo' && api.isOverdue) status = 'vencido';

  return {
    id: api._id,
    book: api.book && typeof api.book === 'object'
      ? { id: api.book._id, title: api.book.title, author: api.book.author }
      : null,
    user: api.user && typeof api.user === 'object'
      ? { id: api.user._id, name: api.user.name, email: api.user.email }
      : null,
    loanDate: api.loanDate,
    dueDate: api.dueDate,
    returnDate: api.returnDate,
    status,
    isActive: api.status === 'activo',
  };
}

export function loanToApi(form) {
  return {
    book: form.bookId,
    user: form.userId,
    dueDate: new Date(`${form.dueDate}T23:59:00`).toISOString(),
  };
}
