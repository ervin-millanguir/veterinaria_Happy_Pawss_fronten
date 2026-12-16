import { expect, it } from 'vitest'
import { validarMascota, validarSolicitudCita } from './mascotas'
it('valida nombre, especie y límites de datos básicos', () => {
  expect(validarMascota({ nombre: ' ', especie: 'Dragón', raza: 'x'.repeat(101) })).toEqual({ nombre: expect.any(String), especie: expect.any(String), raza: expect.any(String) })
  expect(validarMascota({ nombre: '  Luna  ', especie: 'Conejo', raza: '' })).toEqual({})
})
it('rechaza una reserva pasada y motivo vacío aunque existan los identificadores', () => {
  const errors = validarSolicitudCita({ servicioId: '2', mascotaId: '3', fecha: '2020-01-01', hora: '12:00', motivo: ' ' }, [{ id: 2 }], [{ id: 3 }], new Date('2026-01-01T12:00:00'))
  expect(errors).toEqual({ fecha: expect.any(String), motivo: expect.any(String) })
})
