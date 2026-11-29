import { describe, it, expect, beforeEach, vi } from 'vitest'
import api from './api'

import {
  registrarUsuario,
  iniciarSesion,
  obtenerSesion,
  cerrarSesion,
  listarUsuarios,
  validarSesionRemota,
} from './authService'

vi.mock('./api', () => ({
  default: {
    post: vi.fn(),
    get: vi.fn(),
  },
}))

const usuario = {
  id: 1,
  nombre: 'Ana',
  apellido: 'Perez',
  correo: 'ana@correo.cl',
  rol: 'dueno_mascota',
}

const datos = {
  ...usuario,
  correo: ' ANA@CORREO.CL ',
  contrasena: 'segura123',
}

function tokenValido() {
  const exp = Math.floor(Date.now() / 1000) + 3600
  return `header.${btoa(JSON.stringify({ exp }))}.firma`
}

describe('authService', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.resetAllMocks()
  })

  it('registra usuario y normaliza correo', async () => {
    api.post.mockResolvedValue({
      data: { usuario }
    })

    const r = await registrarUsuario(datos)

    expect(r.ok).toBe(true)
    expect(r.usuario.correo).toBe('ana@correo.cl')
    expect(api.post).toHaveBeenCalledWith(
      '/auth/registro',
      expect.objectContaining({ correo: 'ana@correo.cl' })
    )
  })

  it('rechaza correo duplicado', async () => {
    api.post.mockRejectedValue({
      response: {
        status: 409,
        data: { mensaje: 'Ya existe el correo' },
      },
    })

    const r = await registrarUsuario(datos)
    expect(r.ok).toBe(false)
    expect(r.mensaje).toContain('Ya existe')
  })

  it('consulta usuarios desde la API', async () => {
    api.get.mockResolvedValue({ data: [usuario] })

    const r = await listarUsuarios()

    expect(api.get).toHaveBeenCalledWith('/usuarios')
    expect(r).toEqual([usuario])
    expect(r[0]).not.toHaveProperty('contrasena')
  })

  it('inicia sesion y conserva el JWT', async () => {
    const token = tokenValido()
    api.post.mockResolvedValue({
      data: { token, usuario }
    })

    const r = await iniciarSesion(
      usuario.correo, 'segura123'
    )

    expect(r.ok).toBe(true)
    expect(obtenerSesion()).toEqual(usuario)
    expect(localStorage.getItem('happyPawsToken')).toBe(token)
  })

  it('rechaza credenciales y permite cerrar sesion', async () => {
    api.post.mockRejectedValueOnce({
      response: {
        status: 401,
        data: { mensaje: 'Credenciales incorrectas' },
      },
    })

    const r = await iniciarSesion(usuario.correo, 'incorrecta')
    expect(r.ok).toBe(false)

    api.post.mockResolvedValue({
      data: { token: tokenValido(), usuario }
    })

    await iniciarSesion(usuario.correo, 'segura123')
    cerrarSesion()

    expect(obtenerSesion()).toBeNull()
    expect(localStorage.getItem('happyPawsToken')).toBeNull()
  })

  it('revalida el usuario y actualiza su rol', async () => {
    const actualizado = { ...usuario, rol: 'recepcionista' }

    localStorage.setItem('happyPawsToken', tokenValido())
    api.get.mockResolvedValue({
      data: { usuario: actualizado }
    })

    expect(await validarSesionRemota()).toEqual(actualizado)
    expect(api.get).toHaveBeenCalledWith('/auth/me')
    expect(obtenerSesion()).toEqual(actualizado)
  })
})
