import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, expect, it, vi } from 'vitest'
import CitaResultado from './CitaResultado'
import api from '../services/api'
vi.mock('../services/api', () => ({ default: { get: vi.fn() } }))
beforeEach(() => vi.resetAllMocks())
it('recupera el comprobante por ID con el estado actual, sin anunciar pendiente si ya está confirmada', async () => {
  api.get.mockResolvedValue({ data: { id: 8, nombreMascota: 'Luna', especie: 'Gato', servicio: 'Control', fecha: '2099-02-11', hora: '13:00:00', estado: 'Confirmada', motivo: 'Revisión', fechaSolicitud: '2026-12-15T20:00:00Z' } })
  render(<MemoryRouter initialEntries={['/cita-resultado?id=8']}><CitaResultado /></MemoryRouter>)
  expect(await screen.findByRole('heading', { name: 'Comprobante de cita #8' })).toBeInTheDocument()
  expect(screen.getByText('Estado actual de tu solicitud: Confirmada.')).toBeInTheDocument()
  expect(screen.queryByText(/pendiente de confirmación/)).not.toBeInTheDocument()
  expect(api.get).toHaveBeenCalledWith('/citas/8')
})
it('no presenta una respuesta prohibida como un comprobante vacío', async () => {
  api.get.mockRejectedValue({ response: { status: 403, data: { mensaje: 'No tienes permiso para consultar esta cita' } } })
  render(<MemoryRouter initialEntries={['/cita-resultado?id=8']}><CitaResultado /></MemoryRouter>)
  expect(await screen.findByRole('alert')).toHaveTextContent('No tienes permiso')
  expect(screen.queryByText('¡Solicitud registrada!')).not.toBeInTheDocument()
})
