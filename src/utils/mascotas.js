export const especiesMascota = ['Perro', 'Gato', 'Ave', 'Conejo', 'Otro']

export function validarMascota(datos) {
  const errores = {}
  const nombre = datos.nombre.trim()
  if (!nombre || nombre.length > 100) errores.nombre = 'Ingresa un nombre de hasta 100 caracteres.'
  if (!especiesMascota.includes(datos.especie)) errores.especie = 'Selecciona una especie válida.'
  if (datos.raza.trim().length > 100) errores.raza = 'La raza admite hasta 100 caracteres.'
  return errores
}

export function validarSolicitudCita(datos, servicios, mascotas, ahora = new Date()) {
  const errores = {}
  if (!servicios.some(s => String(s.id) === datos.servicioId)) errores.servicioId = 'Selecciona un servicio.'
  if (!mascotas.some(m => String(m.id) === datos.mascotaId)) errores.mascotaId = 'Selecciona una de tus mascotas.'
  if (!datos.fecha) errores.fecha = 'Selecciona una fecha.'
  if (!datos.hora) errores.hora = 'Selecciona una hora.'
  if (datos.fecha && datos.hora) {
    const fecha = new Date(`${datos.fecha}T${datos.hora}`)
    if (Number.isNaN(fecha.getTime()) || fecha <= ahora) errores.fecha = 'Selecciona una fecha y hora futuras.'
  }
  if (!datos.motivo.trim() || datos.motivo.trim().length > 1000) errores.motivo = 'Indica un motivo de hasta 1000 caracteres.'
  return errores
}
