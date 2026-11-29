import useAuth from '../../context/useAuth'
import { NavLink, Link } from 'react-router-dom'

export default function PlantillaAdmin({ children }) {
  const { esAdministrador } = useAuth()
  const enlaces = [
    { to: '/admin', texto: 'Dashboard', exacto: true },
    { to: '/admin/usuarios', texto: 'Usuarios' },
    { to: '/admin/servicios', texto: 'Servicios' },
    { to: '/admin/productos', texto: 'Productos' },
    { to: '/admin/citas', texto: 'Citas' },
    { to: '/clinica', texto: 'Fichas clínicas' },
  ]

  return (
    <div className="min-vh-100 d-flex flex-column bg-light">
      <header className="bg-dark text-white py-3">
        <div className="container d-flex flex-wrap justify-content-between align-items-center gap-3">
          <Link to={esAdministrador ? "/admin" : "/admin/citas"} className="text-white text-decoration-none fw-bold fs-4">
            HAPPY PAWS | Administración
          </Link>

          <nav className="d-flex flex-wrap gap-3" aria-label="Administración">
            {enlaces.filter(e => esAdministrador || ['/admin/citas','/clinica'].includes(e.to)).map((enlace) => (
              <NavLink
                key={enlace.to}
                to={enlace.to}
                className={({ isActive }) =>
                  `text-decoration-none ${isActive ? 'text-warning fw-bold' : 'text-white'}`
                }
                end={enlace.exacto}
              >
                {enlace.texto}
              </NavLink>
            ))}

            <Link to="/inicio" className="text-white text-decoration-none">
              Volver al sitio
            </Link>
          </nav>
        </div>
      </header>

      <main className="container py-4 flex-grow-1">
        {children}
      </main>

      <footer className="bg-white border-top py-3">
        <div className="container text-muted small">
          Happy Paws · Panel de administración
        </div>
      </footer>
    </div>
  )
}
