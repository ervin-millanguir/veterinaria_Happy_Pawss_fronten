import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import CampoFormulario from '../components/molecules/CampoFormulario'
import Boton from '../components/atoms/Boton'
import useAuth from '../context/useAuth'
import PlantillaAcceso from '../components/templates/PlantillaAcceso'

export default function Login() {
  const [datos, setDatos] = useState({ correo: '', contrasena: '' })
  const [error, setError] = useState('')
  const [cargando, setCargando] = useState(false)

  const { iniciarSesion, estaAutenticado, verificandoSesion, errorValidacion, revalidar, cerrarSesion } = useAuth()
  const navegar = useNavigate()
  const location = useLocation()

  function manejarCambio(event) {
    const { name, value } = event.target
    setDatos((anteriores) => ({ ...anteriores, [name]: value }))
    setError('')
  }

  async function manejarEnvio(event) {
    event.preventDefault()

    if (!datos.correo.trim() || !datos.contrasena) {
      setError('Completa tu correo electrónico y contraseña.')
      return
    }

    setCargando(true)
    setError('')

    try {
      const resultado = await iniciarSesion(datos.correo, datos.contrasena)

      if (!resultado.ok) {
        setError(resultado.mensaje)
        return
      }

      navegar(location.state?.desde || '/inicio', { replace: true })
    } catch {
      setError('Ocurrió un error al iniciar sesión.')
    } finally {
      setCargando(false)
    }
  }

  if (verificandoSesion) return <main className="container py-5" role="status">Verificando sesión...</main>
  if (errorValidacion) return <main className="container py-5"><div className="alert alert-warning" role="alert">{errorValidacion}</div><button className="btn btn-success me-2" onClick={() => revalidar()}>Reintentar</button><button className="btn btn-outline-secondary" onClick={cerrarSesion}>Usar otra cuenta</button></main>
  if (estaAutenticado) return <Navigate to='/inicio' replace />

  return (
    <PlantillaAcceso>
      <header className="hp-auth-heading"><h1>¡Bienvenido de nuevo!</h1><p>Inicia sesión en tu cuenta de Happy Paws.</p></header>
      <form onSubmit={manejarEnvio} className="hp-auth-form">
        <CampoFormulario id="correo" etiqueta="Correo electrónico" tipo="email" valor={datos.correo} onChange={manejarCambio} placeholder="nombre@correo.cl" />
        <CampoFormulario id="contrasena" etiqueta="Contraseña" tipo="password" valor={datos.contrasena} onChange={manejarCambio} mostrarControlContrasena />
        <Boton tipo="submit" variante="success" disabled={cargando}>{cargando ? 'Ingresando...' : 'Ingresar'}</Boton>
        {error && <div className="alert alert-danger mt-3" role="alert">{error}</div>}
      </form>
      <p className="text-center mt-4 mb-0">¿No tienes una cuenta? <Link to="/registro">Regístrate</Link></p>
    </PlantillaAcceso>
  )
}
