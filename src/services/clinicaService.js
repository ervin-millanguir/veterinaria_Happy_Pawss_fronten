import api from './api'
export async function listarMascotas() { return (await api.get('/clinica/mascotas')).data }
export async function listarAvisos() { return (await api.get('/clinica/avisos')).data }
export async function listarConsultas(id) { return (await api.get(`/clinica/mascotas/${id}/consultas`)).data }
export async function guardarMascota(datos, id) { return (await (id ? api.put(`/clinica/mascotas/${id}`, datos) : api.post('/clinica/mascotas', datos))).data }
export async function registrarConsulta(id, datos) { return (await api.post(`/clinica/mascotas/${id}/consultas`, datos)).data }
export async function consultarReporte(rango) { return (await api.get('/clinica/reportes', {params:rango})).data }

export async function registrarMiMascota({ nombre, especie, raza }) { return (await api.post('/clinica/mis-mascotas', { nombre, especie, raza })).data }
