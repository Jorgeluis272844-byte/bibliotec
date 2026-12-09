// Normaliza la respuesta paginada de la API: { data, pagination }
export function pageFromApi(response, itemAdapter) {
  const pagination = response?.pagination || {};
  return {
    items: (response?.data || []).map(itemAdapter),
    page: pagination.page || 1,
    totalPages: pagination.totalPages || 1,
    total: pagination.total || 0,
  };
}
