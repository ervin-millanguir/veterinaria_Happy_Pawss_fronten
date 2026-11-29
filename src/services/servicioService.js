import api from './api'
const adaptar = x => ({ ...x, categoria: x.categoria || 'Sin categoría', especie: x.especie || 'No especificada', duracion: x.duracion || 'No especificada', codigo: x.codigo || '', observaciones: x.observaciones || ''  })
export async function listarServicios() { return (await api.get('/servicios')).data.map(adaptar) }
export async function obtenerServicio(id) {
  try { return adaptar((await api.get(`/servicios/${id}`)).data) }
  catch (e) { if (e.response?.status === 404) return null; throw e }
}
export async function crearServicio(datos) { return adaptar((await api.post('/servicios', { ...datos, ...(datos.descripcion !== undefined || datos.observaciones !== undefined || datos.nombre !== undefined ? { descripcion: datos.descripcion?.trim() || datos.observaciones?.trim() || datos.nombre?.trim() || 'Servicio veterinario' } : {}) })).data) }
export async function actualizarServicio(id, datos) { return adaptar((await api.put(`/servicios/${id}`, { ...datos, ...(datos.descripcion !== undefined || datos.observaciones !== undefined || datos.nombre !== undefined ? { descripcion: datos.descripcion?.trim() || datos.observaciones?.trim() || datos.nombre?.trim() || 'Servicio veterinario' } : {}) })).data) }
export async function eliminarServicio(id) { return (await api.delete(`/servicios/${id}`)).data }
