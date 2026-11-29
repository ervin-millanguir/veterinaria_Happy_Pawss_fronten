import useListaRemota from '../context/useListaRemota'

import { useState } from 'react'
import FormularioServicio from '../components/organisms/FormularioServicio'
import PlantillaAdmin from '../components/templates/PlantillaAdmin'
import {
  actualizarServicio,
  crearServicio,
  eliminarServicio,
  listarServicios,
} from '../services/servicioService'

export default function AdminServicios() {
  const { datos: servicios, cargando, error, setDatos, setError } = useListaRemota(listarServicios)
  const [guardando, setGuardando] = useState(false)
  const [editado, setEditado] = useState(null)
  const [idPendienteEliminar, setIdPendienteEliminar] = useState(null)

  async function guardar(datos) {
    if (guardando) return false
    setGuardando(true); setError('')
    try {
      const servicio = editado ? await actualizarServicio(editado.id, datos) : await crearServicio(datos)
      setDatos(a => editado ? a.map(x => x.id === servicio.id ? servicio : x) : [...a, servicio]); setEditado(null); return true
    } catch (e) { setError(e.response?.data?.mensaje || 'No se pudo guardar'); return false }
    finally { setGuardando(false) }
  }
  async function eliminar(id) {
    if (guardando) return
    setGuardando(true); setError('')
    try { await eliminarServicio(id); setDatos(a => a.filter(x => x.id !== id)); setIdPendienteEliminar(null) }
    catch (e) { setError(e.response?.data?.mensaje || 'No se pudo eliminar') }
    finally { setGuardando(false) }
  }

  return (
    <PlantillaAdmin>
      <h1 className="mb-2">Administración de servicios</h1>
      <p className="text-muted">
        Crea, modifica y elimina los servicios veterinarios del catálogo administrativo.
      </p>

      {cargando && <p role="status">Cargando datos...</p>}
      {error && <div className="alert alert-danger" role="alert">{error}</div>}
      <FormularioServicio
        key={editado?.id ?? 'nuevo'}
        servicioEditado={editado}
        onGuardar={guardar}
        guardando={guardando}
        onCancelar={() => setEditado(null)}
      />

      {idPendienteEliminar !== null && (
        <div className="alert alert-warning d-flex flex-wrap justify-content-between align-items-center gap-2">
          <span>¿Seguro que deseas eliminar este servicio?</span>
          <div className="d-flex gap-2">
            <button
              type="button"
              className="btn btn-danger"
              onClick={() => eliminar(idPendienteEliminar)} disabled={guardando}
            >
              Sí, eliminar
            </button>
            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={() => setIdPendienteEliminar(null)}
            >
              Cancelar
            </button>
          </div>
        </div>
      )}

      <h2 className="h4 mt-4">Servicios registrados ({servicios.length})</h2>

      <div className="table-responsive">
        <table className="table table-striped align-middle">
          <thead className="table-success">
            <tr>
              <th>Código</th>
              <th>Nombre</th>
              <th>Categoría</th>
              <th>Precio</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {servicios.map((servicio) => (
              <tr key={servicio.id}>
                <td>{servicio.codigo || servicio.id}</td>
                <td>{servicio.nombre}</td>
                <td>{servicio.categoria}</td>
                <td>
                  {Number(servicio.precio || 0).toLocaleString('es-CL', {
                    style: 'currency',
                    currency: 'CLP',
                    maximumFractionDigits: 0,
                  })}
                </td>
                <td>
                  <div className="d-flex gap-2">
                    <button
                      className="btn btn-sm btn-outline-primary"
                      onClick={() => setEditado(servicio)}
                      type="button"
                    >
                      Editar
                    </button>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => setIdPendienteEliminar(servicio.id)}
                      type="button"
                    >
                      Eliminar
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PlantillaAdmin>
  )
}
