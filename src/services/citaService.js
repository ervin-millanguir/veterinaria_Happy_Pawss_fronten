import api from './api'
export async function listarCitas() { return (await api.get('/citas')).data }
export async function listarMisCitas() { return (await api.get('/citas/mis-citas')).data }
export async function crearCita(datos) {
  const { servicioId, nombreMascota, especie, fecha, hora, motivo } = datos
  return (await api.post('/citas', { servicioId: Number(servicioId), nombreMascota, especie, fecha, hora, motivo })).data
}
export async function actualizarEstadoCita(id, estado) { return (await api.patch(`/citas/${id}/estado`, { estado })).data }
export async function obtenerCita(id) { return (await api.get(`/citas/${id}`)).data }

export async function reagendarCita(id, fecha, hora) { return (await api.patch(`/citas/${id}/horario`, { fecha, hora })).data }
