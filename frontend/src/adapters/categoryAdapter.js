export function categoryFromApi(api) {
  return {
    id: api._id,
    name: api.name,
    description: api.description || '',
    booksCount: api.booksCount ?? 0,
  };
}

export function categoryToApi(form) {
  return {
    name: form.name.trim(),
    description: form.description.trim(),
  };
}
