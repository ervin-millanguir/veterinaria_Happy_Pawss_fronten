import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, expect, it, vi } from 'vitest'
import MisMascotas from './MisMascotas'
import api from '../services/api'

vi.mock('../services/api', () => ({ default: { get: vi.fn(), post: vi.fn() } }))
vi.mock('../context/useAuth', () => ({ default: () => ({ usuario: { id: 3, rol: 'dueno_mascota' } }) }))
beforeEach(() => vi.resetAllMocks())
const mostrar = () => render(<MemoryRouter><MisMascotas /></MemoryRouter>)
function completar() {
  fireEvent.change(screen.getByLabelText('Nombre de la mascota'), { target: { value: 'Luna' } })
  fireEvent.change(screen.getByLabelText('Especie'), { target: { value: 'Gato' } })
}
it('registra sólo datos básicos y vuelve a consultar las mascotas del servidor', async () => {
  api.get.mockResolvedValueOnce({ data: [] }).mockResolvedValue({ data: [{ id: 7, nombre: 'Luna', especie: 'Gato' }] })
  api.post.mockResolvedValue({ data: { id: 7, nombre: 'Luna', especie: 'Gato' } })
  mostrar()
  await screen.findByText('Aún no tienes mascotas registradas.')
  completar()
  fireEvent.click(screen.getByRole('button', { name: 'Guardar mascota' }))
  expect(await screen.findByRole('link', { name: 'Solicitar cita para Luna' })).toHaveAttribute('href', '/solicitar-cita?mascota=7')
  expect(api.post).toHaveBeenCalledWith('/clinica/mis-mascotas', { nombre: 'Luna', especie: 'Gato', raza: '' })
  expect(api.get).toHaveBeenCalledTimes(2)
})
it('conserva el formulario al fallar el registro y no anuncia éxito', async () => {
  api.get.mockResolvedValue({ data: [] })
  api.post.mockRejectedValue({ response: { status: 503, data: { mensaje: 'Servicio no disponible' } } })
  mostrar(); completar()
  fireEvent.click(screen.getByRole('button', { name: 'Guardar mascota' }))
  expect(await screen.findByRole('alert')).toHaveTextContent('Servicio no disponible')
  expect(screen.getByLabelText('Nombre de la mascota')).toHaveValue('Luna')
  expect(screen.queryByText(/quedó registrada/)).not.toBeInTheDocument()
})
it('valida antes de enviar y bloquea envíos mientras guarda', async () => {
  api.get.mockResolvedValue({ data: [] })
  api.post.mockReturnValue(new Promise(() => {}))
  mostrar()
  fireEvent.click(screen.getByRole('button', { name: 'Guardar mascota' }))
  expect(await screen.findByText('Selecciona una especie válida.')).toBeInTheDocument()
  expect(api.post).not.toHaveBeenCalled()
  completar()
  fireEvent.click(screen.getByRole('button', { name: 'Guardar mascota' }))
  await waitFor(() => expect(screen.getByRole('button', { name: 'Guardando…' })).toBeDisabled())
  expect(api.post).toHaveBeenCalledTimes(1)
})
it('distingue una consulta fallida de una lista vacía y permite reintentar', async () => {
  api.get.mockRejectedValueOnce(new Error('red')).mockResolvedValueOnce({ data: [] })
  mostrar()
  fireEvent.click(await screen.findByRole('button', { name: 'Volver a consultar' }))
  expect(await screen.findByText('Aún no tienes mascotas registradas.')).toBeInTheDocument()
})
