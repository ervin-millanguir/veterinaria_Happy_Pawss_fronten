import { render, screen, fireEvent } from '@testing-library/react'
import { beforeEach, expect, it, vi } from 'vitest'
import SelectorCategoria from './SelectorCategoria'
import api from '../../services/api'
vi.mock('../../services/api', () => ({ default: { get: vi.fn() } }))
beforeEach(() => vi.resetAllMocks())
it('ofrece únicamente las categorías del tipo correcto y envía su identificador', async () => {
  api.get.mockResolvedValue({ data: [{ id: 1, nombre: 'Consulta', tipo: 'servicios' }, { id: 2, nombre: 'Alimentos', tipo: 'productos' }] })
  const change = vi.fn()
  render(<SelectorCategoria tipo="servicios" id="categoria" value="" onChange={change} />)
  await screen.findByRole('option', { name: 'Consulta' })
  expect(screen.queryByRole('option', { name: 'Alimentos' })).not.toBeInTheDocument()
  fireEvent.change(screen.getByLabelText('Categoría'), { target: { value: '1' } })
  expect(change).toHaveBeenCalledOnce()
})
it('bloquea la selección al fallar la API y permite reintentar', async () => {
  api.get.mockRejectedValueOnce(new Error('red')).mockResolvedValueOnce({ data: [] })
  render(<SelectorCategoria tipo="servicios" id="categoria" value="" onChange={() => {}} />)
  fireEvent.click(await screen.findByRole('button', { name: 'Reintentar' }))
  expect(await screen.findByText(/Crea primero una categoría de servicios/)).toBeInTheDocument()
  expect(api.get).toHaveBeenCalledTimes(2)
})
