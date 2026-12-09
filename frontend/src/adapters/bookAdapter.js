// Convierte el libro de la API (_id, category poblada...) al formato que usa la UI
export function bookFromApi(api) {
  return {
    id: api._id,
    title: api.title,
    author: api.author,
    isbn: api.isbn,
    year: api.publishedYear ?? '',
    description: api.description || '',
    category: api.category ? { id: api.category._id, name: api.category.name } : null,
    totalCopies: api.totalCopies,
    availableCopies: api.availableCopies,
    isAvailable: api.availableCopies > 0,
  };
}

// Convierte el formulario al body que espera la API
export function bookToApi(form) {
  const body = {
    title: form.title.trim(),
    author: form.author.trim(),
    isbn: form.isbn.trim(),
    description: form.description.trim(),
    category: form.categoryId,
    totalCopies: Number(form.totalCopies),
  };
  if (form.year !== '') body.publishedYear = Number(form.year);
  return body;
}
