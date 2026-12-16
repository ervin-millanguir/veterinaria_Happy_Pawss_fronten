import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { beforeEach, expect, it, vi } from 'vitest'
import AdminCategorias from './AdminCategorias'
import api from '../services/api'

vi.mock('../services/api', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() } }))
vi.mock('../components/templates/PlantillaAdmin', () => ({ default: ({ children }) => <main>{children}</main> }))
const refresh = vi.hoisted(() => vi.fn())
vi.mock('../context/useProductos', () => ({ useProductos: () => ({ recargar: refresh }) }))
const category = { id: 4, nombre: 'Consultas', tipo: 'servicios', asignados: 1 }
beforeEach(() => { vi.resetAllMocks(); api.get.mockResolvedValue({ data: [category] }); refresh.mockResolvedValue() })

it('crea una categoría y actualiza el listado sin recargar la página', async () => {
  api.post.mockResolvedValue({ data: { id: 5, nombre: 'Control', tipo: 'servicios', asignados: 0 } })
  render(<AdminCategorias />)
  await screen.findByText('Consultas')
  fireEvent.change(screen.getByLabelText('Nombre de la categoría'), { target: { value: 'Control' } })
  fireEvent.click(screen.getByRole('button', { name: 'Crear categoría', exact: true }))
  expect(await screen.findByText('Control', { selector: 'td' })).toBeInTheDocument()
  expect(api.post).toHaveBeenCalledWith('/categorias', { nombre: 'Control', tipo: 'servicios' })
  expect(refresh).toHaveBeenCalledOnce()
})
it('renombra conservando el tipo y refresca los productos asociados', async () => {
  api.put.mockResolvedValue({ data: { ...category, nombre: 'Consultas generales' } })
  render(<AdminCategorias />)
  fireEvent.click(await screen.findByRole('button', { name: 'Editar categoría Consultas' }))
  expect(screen.getByLabelText('Tipo')).toBeDisabled()
  fireEvent.change(screen.getByLabelText('Nombre de la categoría'), { target: { value: 'Consultas generales' } })
  fireEvent.click(screen.getByRole('button', { name: 'Guardar cambios' }))
  expect(await screen.findByText('Consultas generales', { selector: 'td' })).toBeInTheDocument()
  expect(api.put).toHaveBeenCalledWith('/categorias/4', { nombre: 'Consultas generales' })
  expect(refresh).toHaveBeenCalledOnce()
})
it('conserva la edición y muestra el conflicto al repetir un nombre', async () => {
  api.post.mockRejectedValue({ response: { status: 409, data: { mensaje: 'Categoría duplicada' } } })
  render(<AdminCategorias />)
  await screen.findByText('Consultas')
  fireEvent.change(screen.getByLabelText('Nombre de la categoría'), { target: { value: 'Consultas' } })
  fireEvent.click(screen.getByRole('button', { name: 'Crear categoría', exact: true }))
  expect(await screen.findByRole('alert')).toHaveTextContent('Categoría duplicada')
  expect(screen.getByLabelText('Nombre de la categoría')).toHaveValue('Consultas')
})
it('confirma la eliminación y conserva el registro cuando el servidor indica que está asociado', async () => {
  api.delete.mockRejectedValue({ response: { status: 409, data: { mensaje: 'Tiene elementos asociados' } } })
  render(<AdminCategorias />)
  fireEvent.click(await screen.findByRole('button', { name: 'Eliminar categoría Consultas' }))
  expect(api.delete).not.toHaveBeenCalled()
  fireEvent.click(screen.getByRole('button', { name: 'Confirmar eliminación' }))
  await waitFor(() => expect(screen.getByRole('alert')).toHaveTextContent('Tiene elementos asociados'))
  expect(screen.getByText('Consultas', { selector: 'td' })).toBeInTheDocument()
})
it('elimina del listado una categoría vacía tras confirmar', async () => {
  api.delete.mockResolvedValue({ data: {} })
  render(<AdminCategorias />)
  fireEvent.click(await screen.findByRole('button', { name: 'Eliminar categoría Consultas' }))
  fireEvent.click(screen.getByRole('button', { name: 'Confirmar eliminación' }))
  await waitFor(() => expect(screen.queryByText('Consultas', { selector: 'td' })).not.toBeInTheDocument())
  expect(api.delete).toHaveBeenCalledWith('/categorias/4')
})
