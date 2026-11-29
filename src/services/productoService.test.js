import { beforeEach, describe, expect, it, vi } from 'vitest'
import api from './api'
import { listarProductos, obtenerProducto, crearProducto, actualizarProducto, eliminarProducto } from './productoService'
vi.mock('./api', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() } }))
const fila = { id: 5, nombre: 'Prueba', precio: 1500, stock: 2, categoria: 'Consultas', especie: 'Perro', presentacion: 'Unidad', duracion: '30 min', codigo: 'TEST', observaciones: 'Prueba' }
describe('productoService', () => {
  beforeEach(() => vi.resetAllMocks())
  it('lista desde API', async () => { api.get.mockResolvedValue({ data: [fila] }); expect(await listarProductos()).toEqual([fila]); expect(api.get).toHaveBeenCalledWith('/productos') })
  it('consulta por ID', async () => { api.get.mockResolvedValue({ data: fila }); expect(await obtenerProducto(5)).toEqual(fila); expect(api.get).toHaveBeenCalledWith('/productos/5') })
  it('crea en API', async () => { api.post.mockResolvedValue({ data: fila }); expect(await crearProducto(fila)).toEqual(fila); expect(api.post).toHaveBeenCalledWith('/productos', expect.objectContaining({nombre: fila.nombre, categoria: fila.categoria})) })
  it('actualiza en API', async () => { api.put.mockResolvedValue({ data: { ...fila, precio: 2000 } }); expect((await actualizarProducto(5, {precio: 2000})).precio).toBe(2000); expect(api.put).toHaveBeenCalledWith('/productos/5', {precio: 2000}) })
  it('elimina en API', async () => { api.delete.mockResolvedValue({ data: {} }); await eliminarProducto(5); expect(api.delete).toHaveBeenCalledWith('/productos/5') })
  it('distingue 404 de fallo de red', async () => { api.get.mockRejectedValueOnce({ response: { status: 404 } }); expect(await obtenerProducto(5)).toBeNull(); api.get.mockRejectedValueOnce(new Error('red')); await expect(obtenerProducto(5)).rejects.toThrow('red') })
  it('propaga rechazo del servidor', async () => { api.post.mockRejectedValue(new Error('403')); await expect(crearProducto(fila)).rejects.toThrow('403') })
})
