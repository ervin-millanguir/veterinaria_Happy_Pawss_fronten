import { normalizarRol } from '../utils/roles'
import { useCallback, useEffect, useRef, useState } from 'react'
import AuthContext from './AuthContext'
import { cerrarSesion as eliminarSesion, iniciarSesion as autenticar, obtenerSesion,
  registrarUsuario, validarSesionRemota } from '../services/authService'

export default function AuthProvider({children}) {
  const [usuario, setUsuario] = useState(obtenerSesion)
  const [verificandoSesion, setVerificandoSesion] = useState(() => Boolean(obtenerSesion()))
  const [errorValidacion, setErrorValidacion] = useState('')
  const version = useRef(0)
  const limpiar = useCallback(() => {
    version.current++
    setUsuario(null); setVerificandoSesion(false); setErrorValidacion('')
  }, [])
  const revalidar = useCallback(async (esperar = true) => {
    if (!obtenerSesion()) { limpiar(); return }
    const id = ++version.current
    const token = localStorage.getItem('happyPawsToken')
    if (esperar) setVerificandoSesion(true)
    try {
      const actual = await validarSesionRemota()
      if (id === version.current && localStorage.getItem('happyPawsToken') === token) {
        setUsuario(actual); setErrorValidacion('')
      }
    } catch (e) {
      if (id !== version.current || localStorage.getItem('happyPawsToken') !== token) return
      if (e.response?.status === 401) { eliminarSesion(); limpiar() }
      else setErrorValidacion('No se pudo verificar tu sesión. Intenta nuevamente.')
    } finally { if (id === version.current) setVerificandoSesion(false) }
  }, [limpiar])
  useEffect(() => {
    window.addEventListener('happy-paws-sesion-vencida', limpiar)
    if (obtenerSesion()) revalidar()
    const intervalo = window.setInterval(() => { revalidar(false) }, 30000)
    return () => { version.current++; window.removeEventListener('happy-paws-sesion-vencida', limpiar); window.clearInterval(intervalo) }
  }, [limpiar, revalidar])
  async function registrar(datos) { return registrarUsuario(datos) }
  async function iniciarSesion(correo, contrasena) {
    const r = await autenticar(correo, contrasena)
    if (r.ok) { version.current++; setUsuario(r.usuario); setErrorValidacion(''); setVerificandoSesion(false) }
    return r
  }
  function cerrarSesion() { eliminarSesion(); limpiar() }
  function actualizarUsuarioLocal(datos) {
    localStorage.setItem('sesionActual',JSON.stringify(datos)); setUsuario(datos)
  }
  const estaAutenticado = Boolean(usuario) && Boolean(obtenerSesion()) && !verificandoSesion && !errorValidacion
  return <AuthContext.Provider value={{ usuario, estaAutenticado, verificandoSesion, errorValidacion, revalidar,
    esAdministrador: estaAutenticado && normalizarRol(usuario?.rol) === 'administrador', registrar,
    iniciarSesion, cerrarSesion, actualizarUsuarioLocal }}>{children}</AuthContext.Provider>
}
