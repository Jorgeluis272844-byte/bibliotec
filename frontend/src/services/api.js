// Cliente HTTP base: todas las llamadas a la API pasan por aquí.
// Ningún componente usa fetch directamente.
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api/v1';
const TOKEN_KEY = 'bibliotec_token';

export const tokenStorage = {
  get: () => localStorage.getItem(TOKEN_KEY),
  set: (token) => localStorage.setItem(TOKEN_KEY, token),
  clear: () => localStorage.removeItem(TOKEN_KEY),
};

// Error con el código HTTP para que la UI sepa si fue 400, 404, 409, etc.
export class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export async function request(path, { method = 'GET', body, params } = {}) {
  const url = new URL(`${API_URL}${path}`);

  // Solo mandamos los filtros que tienen valor
  Object.entries(params || {}).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      url.searchParams.set(key, value);
    }
  });

  const headers = { 'Content-Type': 'application/json' };
  const token = tokenStorage.get();
  if (token) headers.Authorization = `Bearer ${token}`;

  let response;
  try {
    response = await fetch(url, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError(0, 'No se pudo conectar con el servidor. Revisa que la API esté encendida.');
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    // Si el token expiró avisamos al AuthContext para cerrar la sesión
    if (response.status === 401 && token) {
      window.dispatchEvent(new Event('auth:expired'));
    }
    throw new ApiError(response.status, data?.message || `Error ${response.status}`);
  }

  return data;
}
