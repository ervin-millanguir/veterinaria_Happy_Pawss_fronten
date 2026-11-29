import { describe, it, expect } from 'vitest'
import { normalizarRol, tieneRol } from './roles'
describe('roles', () => {
  it('normaliza aliases', () => { expect(normalizarRol('ADMIN')).toBe('administrador'); expect(normalizarRol('CLIENTE')).toBe('dueno_mascota'); expect(normalizarRol('RECEPCIONISTA')).toBe('recepcionista') })
  it('restringe recepcionista al permiso indicado', () => { expect(tieneRol('RECEPCIONISTA',['administrador','recepcionista'])).toBe(true); expect(tieneRol('recepcionista',['administrador'])).toBe(false); expect(tieneRol('desconocido',['administrador'])).toBe(false) })
})
