import { Link, Navigate } from 'react-router-dom'
import useAuth from '../context/useAuth'
import FormularioRegistro from '../components/organisms/FormularioRegistro'
import PlantillaAcceso from '../components/templates/PlantillaAcceso'

export default function Registro() {
  const { estaAutenticado, verificandoSesion, errorValidacion } = useAuth()
  if (verificandoSesion) return <main className="container py-5" role="status">Verificando sesión...</main>
  if (errorValidacion) return <Navigate to='/login' replace />
  if (estaAutenticado) return <Navigate to='/inicio' replace />
  return (
    <PlantillaAcceso>
      <header className="hp-auth-heading"><h1>Crea tu cuenta</h1><p>Completa tus datos para registrarte.</p></header>
      <div className="hp-auth-form"><FormularioRegistro /></div>
      <p className="text-center mt-4 mb-0"><Link to="/login">Ya tengo una cuenta</Link></p>
    </PlantillaAcceso>
  )
}
