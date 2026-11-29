export function normalizarRol(rol) {
  return new Map(Object.entries({ admin: 'administrador', administrador: 'administrador', cliente: 'dueno_mascota', dueno_mascota: 'dueno_mascota', recepcionista: 'recepcionista' })).get(String(rol || '').trim().toLowerCase()) || null
}
export function tieneRol(rol, permitidos) { return permitidos.map(normalizarRol).filter(Boolean).includes(normalizarRol(rol)) }
