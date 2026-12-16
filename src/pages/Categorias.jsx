import useListaRemota from '../context/useListaRemota'

import { Link } from 'react-router-dom'
import { listarCategorias } from '../services/categoriaService'

export default function Categorias() {
  const { datos, cargando, error } = useListaRemota(listarCategorias)
  const categorias = datos.filter(c => c.tipo === 'servicios')

  return (
    <section className="container py-5">
      <div className="text-center mb-5">
        <h1 className="fw-bold text-success">Categorías de servicios</h1>
        <p className="text-muted">
          Explora los servicios veterinarios de Happy Paws según su categoría.
        </p>
      </div>

      {cargando && <p role="status">Cargando datos...</p>}
      {error && <div className="alert alert-danger" role="alert">{error}</div>}
      {!cargando && !error && (categorias.length === 0 ? (
        <div className="alert alert-info text-center">
          No hay categorías disponibles.
        </div>
      ) : (
        <div className="row g-4">
          {categorias.map((categoria) => {
            const cantidad = Number(categoria.asignados)

            return (
              <div className="col-12 col-sm-6 col-lg-4" key={categoria.id}>
                <article className="card h-100 shadow-sm border-0">
                  <div className="card-body p-4 d-flex flex-column">
                    <h2 className="h5 fw-bold">{categoria.nombre}</h2>

                    <p className="text-muted">
                      {cantidad}{' '}
                      {cantidad === 1 ? 'servicio disponible' : 'servicios disponibles'}
                    </p>

                    <Link
                      to={`/servicios?categoria=${encodeURIComponent(categoria.nombre)}`}
                      className="btn btn-success mt-auto"
                    >
                      Ver servicios
                    </Link>
                  </div>
                </article>
              </div>
            )
          })}
        </div>
      ))}

      <div className="text-center mt-5">
        <Link to="/inicio" className="btn btn-outline-success">
          Volver al inicio
        </Link>
      </div>
    </section>
  )
}