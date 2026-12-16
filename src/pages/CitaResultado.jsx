
import { Link, useSearchParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { obtenerCita } from '../services/citaService'

export default function CitaResultado() {
  const [params] = useSearchParams()
  const id = params.get('id')
  const [cita, setCita] = useState(null)
  const [error, setError] = useState('')
  const [cargando, setCargando] = useState(Boolean(id))
  useEffect(() => {
    let activo = true
    setCita(null); setError(''); setCargando(Boolean(id))
    if (id) obtenerCita(id).then(c => { if (activo) setCita(c) }).catch(e => { if (activo) setError(e.response?.data?.mensaje || 'No se pudo consultar la cita') }).finally(() => { if (activo) setCargando(false) })
    return () => { activo = false }
  }, [id])
  if (cargando) return <p className="p-4" role="status">Cargando cita...</p>
  if (error) return <p className="p-4 alert alert-danger" role="alert">{error}</p>

  return (
    <section className="container py-5">
      {cita ? (
        <div className="row justify-content-center">
          <div className="col-12 col-lg-8">
            <div className="card border-success shadow-sm">
              <div className="card-body p-4">
                <div className="alert alert-success">
                  <h1 className="h3">¡Solicitud registrada!</h1>
                  <p className="mb-0">
                    {cita.estado === 'Pendiente' ? 'Tu solicitud está pendiente de confirmación por parte de la clínica.' : `Estado actual de tu solicitud: ${cita.estado}.`}
                  </p>
                </div>

                <h2 className="h5">Comprobante de cita #{cita.id}</h2>
                {cita.fechaSolicitud && <p><strong>Solicitud registrada:</strong> {new Date(cita.fechaSolicitud).toLocaleString('es-CL')}</p>}
                <p><strong>Servicio:</strong> {cita.servicio}</p>
                <p><strong>Mascota:</strong> {cita.nombreMascota}</p>
                <p><strong>Especie:</strong> {cita.especie}</p>
                <p><strong>Fecha:</strong> {cita.fecha}</p>
                <p><strong>Hora:</strong> {cita.hora}</p>
                <p><strong>Motivo:</strong> {cita.motivo}</p>
                <p><strong>Estado:</strong> {cita.estado || 'Pendiente'}</p>

                <div className="d-flex flex-wrap gap-2 mt-4">
                  <Link to="/mis-citas" className="btn btn-success">
                    Ver mis citas
                  </Link>
                  <Link to="/inicio" className="btn btn-outline-success">
                    Volver al inicio
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="alert alert-info">
          No hay una solicitud reciente para mostrar.
          <div className="mt-3">
            <Link to="/solicitar-cita" className="btn btn-success">
              Solicitar una cita
            </Link>
          </div>
        </div>
      )}
    </section>
  )
}
