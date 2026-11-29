import { beforeEach, describe, expect, it, vi } from 'vitest'
import api from './api'
import { listarServicios, obtenerServicio, crearServicio, actualizarServicio, eliminarServicio } from './servicioService'
vi.mock('./api', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() } }))
const fila = { id: 5, nombre: 'Prueba', precio: 1500, stock: 2, categoria: 'Consultas', especie: 'Perro', presentacion: 'Unidad', duracion: '30 min', codigo: 'TEST', observaciones: 'Prueba' }
describe('servicioService', () => {
  beforeEach(() => vi.resetAllMocks())
  it('lista desde API', async () => { api.get.mockResolvedValue({ data: [fila] }); expect(await listarServicios()).toEqual([fila]); expect(api.get).toHaveBeenCalledWith('/servicios') })
  it('consulta por ID', async () => { api.get.mockResolvedValue({ data: fila }); expect(await obtenerServicio(5)).toEqual(fila); expect(api.get).toHaveBeenCalledWith('/servicios/5') })
  it('crea en API', async () => { api.post.mockResolvedValue({ data: fila }); expect(await crearServicio(fila)).toEqual(fila); expect(api.post).toHaveBeenCalledWith('/servicios', expect.objectContaining({nombre: fila.nombre, categoria: fila.categoria})) })
  it('actualiza en API', async () => { api.put.mockResolvedValue({ data: { ...fila, precio: 2000 } }); expect((await actualizarServicio(5, {precio: 2000})).precio).toBe(2000); expect(api.put).toHaveBeenCalledWith('/servicios/5', {precio: 2000}) })
  it('elimina en API', async () => { api.delete.mockResolvedValue({ data: {} }); await eliminarServicio(5); expect(api.delete).toHaveBeenCalledWith('/servicios/5') })
  it('distingue 404 de fallo de red', async () => { api.get.mockRejectedValueOnce({ response: { status: 404 } }); expect(await obtenerServicio(5)).toBeNull(); api.get.mockRejectedValueOnce(new Error('red')); await expect(obtenerServicio(5)).rejects.toThrow('red') })
  it('propaga rechazo del servidor', async () => { api.post.mockRejectedValue(new Error('403')); await expect(crearServicio(fila)).rejects.toThrow('403') })
})
