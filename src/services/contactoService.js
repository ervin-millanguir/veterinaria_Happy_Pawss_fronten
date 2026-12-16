import api from './api'
export async function enviarContacto({ nombre, correo, mensaje }) {
  return (await api.post('/contactos', { nombre: nombre.trim(), correo: correo.trim().toLowerCase(), mensaje: mensaje.trim() })).data
}
export async function listarContactos(pagina = 1) { return (await api.get('/contactos', { params: { pagina } })).data }
