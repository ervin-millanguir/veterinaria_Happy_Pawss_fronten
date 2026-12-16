import api from './api'

export async function listarCategorias() { return (await api.get('/categorias')).data }
export async function crearCategoria(datos) { return (await api.post('/categorias', datos)).data }
export async function actualizarCategoria(id, datos) { return (await api.put(`/categorias/${id}`, datos)).data }
export async function eliminarCategoria(id) { return (await api.delete(`/categorias/${id}`)).data }
