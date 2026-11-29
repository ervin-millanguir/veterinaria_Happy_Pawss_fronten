import api from './api'
const adaptar = x => ({ ...x, categoria: x.categoria || 'Sin categoría', especie: x.especie || 'No especificada', presentacion: x.presentacion || 'No especificada'  })
export async function listarProductos() { return (await api.get('/productos')).data.map(adaptar) }
export async function obtenerProducto(id) {
  try { return adaptar((await api.get(`/productos/${id}`)).data) }
  catch (e) { if (e.response?.status === 404) return null; throw e }
}
export async function crearProducto(datos) { return adaptar((await api.post('/productos', datos)).data) }
export async function actualizarProducto(id, datos) { return adaptar((await api.put(`/productos/${id}`, datos)).data) }
export async function eliminarProducto(id) { return (await api.delete(`/productos/${id}`)).data }
