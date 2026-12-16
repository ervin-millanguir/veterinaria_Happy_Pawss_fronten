export function validarContacto({ nombre, correo, mensaje }) {
  const errores = {}
  if (nombre.trim().length < 2 || nombre.trim().length > 120) errores.nombre = 'Ingresa tu nombre (entre 2 y 120 caracteres).'
  if (correo.trim().length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo.trim())) errores.correo = 'Ingresa un correo electrónico válido.'
  if (mensaje.trim().length < 10 || mensaje.trim().length > 2000) errores.mensaje = 'Escribe una consulta de entre 10 y 2000 caracteres.'
  return errores
}
