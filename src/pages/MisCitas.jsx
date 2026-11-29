
import { Link } from 'react-router-dom'
import ListaMisCitas from '../components/organisms/ListaMisCitas'
import { listarMisCitas } from '../services/citaService'
import useListaRemota from '../context/useListaRemota'

export default function MisCitas() {
  const { datos: citas, cargando, error } = useListaRemota(listarMisCitas)

  return (
    <section className="container py-4">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div>
          <h1 className="text-success">Mis citas</h1>
          <p className="text-muted mb-0">
            Revisa las solicitudes de atención veterinaria registradas en tu cuenta.
          </p>
        </div>
        <Link to="/solicitar-cita" className="btn btn-success">
          Solicitar otra cita
        </Link>
      </div>

      {cargando && <p role="status">Cargando datos...</p>}
      {error && <div className="alert alert-danger" role="alert">{error}</div>}
      {!cargando && !error && <ListaMisCitas citas={citas} />}
    </section>
  )
}
