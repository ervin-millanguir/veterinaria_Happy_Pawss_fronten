import { Link } from 'react-router-dom'
export default function Footer() {
  return (
    <footer className="bg-white border-top py-4 mt-auto">
      <div className="container text-center">
        <p className="fw-bold text-success mb-1">HAPPY PAWS</p>
        <p className="text-muted mb-0">
          Veterinaria y tienda para mascotas
        </p>
        <nav className="d-flex flex-wrap justify-content-center gap-3 mt-3" aria-label="Información de Happy Paws">
          <Link to="/nosotros">Nosotros</Link><Link to="/contacto">Contacto</Link><Link to="/blog">Blog</Link><Link to="/ubicacion">Ubicación</Link>
        </nav>
      </div>
    </footer>
  )
}