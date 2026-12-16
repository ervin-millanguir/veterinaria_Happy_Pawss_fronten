import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, expect, it, vi } from 'vitest'
import FormularioSolicitudCita from './FormularioSolicitudCita'
import api from '../../services/api'
vi.mock('../../services/api', () => ({ default: { get: vi.fn() } }))
beforeEach(() => vi.resetAllMocks())
const pet = { id: 9, nombre: 'Mora', especie: 'Gato' }
function consultas(mascotas = [pet]) {
  api.get.mockImplementation(ruta => Promise.resolve({ data: ruta === '/servicios' ? [{ id: 2, nombre: 'Control' }] : mascotas }))
}
function mostrar(props = {}) { return render(<MemoryRouter><FormularioSolicitudCita {...props} /></MemoryRouter>) }
function fechaMotivo() {
  fireEvent.change(screen.getByLabelText('Fecha'), { target: { value: '2099-01-20' } })
  fireEvent.change(screen.getByLabelText('Hora'), { target: { value: '12:30' } })
  fireEvent.change(screen.getByLabelText('Motivo de la consulta'), { target: { value: 'Revisión' } })
}
it('selecciona la mascota registrada y envía sus identificadores', async () => {
  consultas(); const enviar = vi.fn()
  mostrar({ onSolicitar: enviar, servicioInicial: '2', mascotaInicial: '9' })
  await screen.findByRole('option', { name: 'Mora · Gato' })
  fechaMotivo()
  fireEvent.click(screen.getByRole('button', { name: 'Solicitar cita' }))
  expect(enviar).toHaveBeenCalledWith({ servicioId: '2', mascotaId: '9', fecha: '2099-01-20', hora: '12:30', motivo: 'Revisión' })
  expect(screen.queryByLabelText('Nombre de la mascota')).not.toBeInTheDocument()
})
it('no acepta una mascota ajena introducida mediante parámetros de la URL', async () => {
  consultas(); const enviar = vi.fn()
  mostrar({ onSolicitar: enviar, servicioInicial: '2', mascotaInicial: '500' })
  await screen.findByRole('option', { name: 'Mora · Gato' }); fechaMotivo()
  fireEvent.click(screen.getByRole('button', { name: 'Solicitar cita' }))
  expect(screen.getByText('Selecciona una de tus mascotas.')).toBeInTheDocument()
  expect(enviar).not.toHaveBeenCalled()
})
it('impide enviar sin mascotas y ofrece registrarlas', async () => {
  consultas([]); mostrar()
  expect(await screen.findByText('Registra una mascota antes de solicitar atención.')).toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'Solicitar cita' })).toBeDisabled()
  expect(screen.getByRole('link')).toHaveAttribute('href', '/mis-mascotas')
})
it('un fallo del servicio de mascotas bloquea la reserva sin fingir que no hay mascotas', async () => {
  api.get.mockImplementation(ruta => ruta === '/servicios' ? Promise.resolve({ data: [{ id: 2, nombre: 'Control' }] }) : Promise.reject(new Error('red')))
  mostrar()
  await waitFor(() => expect(screen.getByRole('alert')).toBeInTheDocument())
  expect(screen.getByRole('button', { name: 'Solicitar cita' })).toBeDisabled()
  expect(screen.queryByText('Registra una mascota antes de solicitar atención.')).not.toBeInTheDocument()
})
