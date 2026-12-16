import { beforeEach, describe, expect, it, vi } from 'vitest'
import api from './api'
import { crearCita, listarCitas, listarMisCitas, actualizarEstadoCita, obtenerCita, reagendarCita } from './citaService'
vi.mock('./api', () => ({ default: { get: vi.fn(), post: vi.fn(), patch: vi.fn() } }))
const datos = { servicioId: '2', mascotaId: '9', fecha: '2030-01-01', hora: '10:00', motivo: 'Control' }
const cita = { ...datos, servicioId: 2, id: 7, estado: 'Pendiente' }
describe('citaService', () => {
  beforeEach(() => { localStorage.clear(); vi.resetAllMocks() })
  it('crea con ID de RDS y no guarda datos de citas en localStorage', async () => { api.post.mockResolvedValue({data:cita}); expect(await crearCita({...datos, estado:'Confirmada', usuarioId: 999, nombreMascota: 'Falso', especie: 'Perro'})).toEqual(cita); expect(api.post).toHaveBeenCalledWith('/citas', {...datos, servicioId:2, mascotaId:9}); expect(localStorage.length).toBe(0) })
  it('separa citas propias y administrativas', async () => { api.get.mockResolvedValue({data:[cita]}); expect(await listarMisCitas()).toEqual([cita]); expect(await listarCitas()).toEqual([cita]); expect(api.get.mock.calls).toEqual([['/citas/mis-citas'],['/citas']]) })
  it('consulta y actualiza por ID', async () => { api.get.mockResolvedValue({data:cita}); api.patch.mockResolvedValue({data:{...cita,estado:'Atendida'}}); expect(await obtenerCita(7)).toEqual(cita); expect((await actualizarEstadoCita(7,'Atendida')).estado).toBe('Atendida'); expect(api.patch).toHaveBeenCalledWith('/citas/7/estado',{estado:'Atendida'}) })
  it('propaga conflicto de horario', async () => { const e = {response:{status:409}}; api.post.mockRejectedValue(e); await expect(crearCita(datos)).rejects.toEqual(e) })
})

it('reagenda mediante PATCH de horario', async () => {
  api.patch.mockResolvedValue({data:{...cita, hora:'14:30', estado:'Confirmada'}})
  expect((await reagendarCita(7,'2030-01-01','14:30')).hora).toBe('14:30')
  expect(api.patch).toHaveBeenCalledWith('/citas/7/horario',{fecha:'2030-01-01',hora:'14:30'})
})
