import { tieneRol } from '../../utils/roles'
import { Navigate, Link, useLocation } from 'react-router-dom'
import useAuth from '../../context/useAuth'
export default function RutaProtegida({children,rolesPermitidos}) {
  const { estaAutenticado, usuario, verificandoSesion, errorValidacion, revalidar, cerrarSesion } = useAuth()
  const location = useLocation()
  if (verificandoSesion) return <main className="container py-5" role="status">Verificando sesión...</main>
  if (errorValidacion) return <main className="container py-5"><div className="alert alert-warning" role="alert">{errorValidacion}</div><button className="btn btn-success me-2" onClick={() => revalidar()}>Reintentar</button><button className="btn btn-outline-secondary" onClick={cerrarSesion}>Cerrar sesión</button></main>
  if (!estaAutenticado) return <Navigate to='/login' replace state={{desde:location.pathname + location.search}} />
  if (rolesPermitidos && !tieneRol(usuario?.rol, rolesPermitidos)) {
    return <main className='container py-5'><div className='alert alert-danger' role='alert'>
      <h1 className='h3'>Acceso denegado</h1>
      Tu rol no tiene permiso para ingresar a esta sección.
      <div className='mt-3'><Link to='/inicio'>Volver al inicio</Link></div>
    </div></main>
  }
  return children
}
