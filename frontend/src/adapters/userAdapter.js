export function userFromApi(api) {
  return {
    id: api._id,
    name: api.name,
    email: api.email,
    role: api.role,
    isAdmin: api.role === 'admin',
  };
}

// La contraseña solo se manda si se escribió algo (en edición es opcional)
export function userToApi(form) {
  const body = {
    name: form.name.trim(),
    email: form.email.trim(),
    role: form.role,
  };
  if (form.password) body.password = form.password;
  return body;
}
