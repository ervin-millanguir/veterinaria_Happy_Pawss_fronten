import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, expect, it, vi } from 'vitest'
import Contacto from './Contacto'
import api from '../services/api'
vi.mock('../services/api', () => ({ default: { post: vi.fn() } }))
beforeEach(() => vi.resetAllMocks())
const mostrar = () => render(<MemoryRouter><Contacto /></MemoryRouter>)
function completar() {
  fireEvent.change(screen.getByLabelText('Nombre'), { target: { value: '  Prueba  ' } })
  fireEvent.change(screen.getByLabelText('Correo electrónico'), { target: { value: 'PRUEBA@example.test' } })
  fireEvent.change(screen.getByLabelText('Tu consulta'), { target: { value: 'Consulta de funcionamiento ficticia' } })
}
it('valida los tres campos antes de llamar a la API', () => {
  mostrar(); fireEvent.click(screen.getByRole('button', { name: 'Enviar consulta' }))
  expect(screen.getByText('Ingresa un correo electrónico válido.')).toBeInTheDocument()
  expect(screen.getByLabelText('Tu consulta')).toHaveAttribute('aria-invalid', 'true')
  expect(api.post).not.toHaveBeenCalled()
})
it('muestra confirmación sólo después de guardar y envía campos permitidos normalizados', async () => {
  api.post.mockResolvedValue({ data: { id: 9 } })
  mostrar(); completar(); fireEvent.click(screen.getByRole('button', { name: 'Enviar consulta' }))
  expect(await screen.findByRole('status')).toHaveTextContent('número #9')
  expect(api.post).toHaveBeenCalledWith('/contactos', { nombre: 'Prueba', correo: 'prueba@example.test', mensaje: 'Consulta de funcionamiento ficticia' })
  expect(screen.getByLabelText('Tu consulta')).toHaveValue('')
})
it('conserva los datos y muestra error del servidor sin fingir éxito', async () => {
  api.post.mockRejectedValue({ response: { status: 429, data: { mensaje: 'Espera un minuto' } } })
  mostrar(); completar(); fireEvent.click(screen.getByRole('button', { name: 'Enviar consulta' }))
  expect(await screen.findByRole('alert')).toHaveTextContent('Espera un minuto')
  expect(screen.getByLabelText('Tu consulta')).toHaveValue('Consulta de funcionamiento ficticia')
  expect(screen.queryByRole('status')).not.toBeInTheDocument()
})
it('bloquea el formulario mientras guarda', async () => {
  api.post.mockReturnValue(new Promise(() => {}))
  mostrar(); completar(); fireEvent.click(screen.getByRole('button', { name: 'Enviar consulta' }))
  await waitFor(() => expect(screen.getByRole('button', { name: 'Enviando…' })).toBeDisabled())
  expect(api.post).toHaveBeenCalledTimes(1)
})
