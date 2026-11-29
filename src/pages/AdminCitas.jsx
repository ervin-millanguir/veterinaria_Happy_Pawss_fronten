
import { useState } from 'react'
import useListaRemota from '../context/useListaRemota'
import PlantillaAdmin from '../components/templates/PlantillaAdmin'
import TablaCitas from '../components/organisms/TablaCitas'
import {
  actualizarEstadoCita,
  listarCitas,
} from '../services/citaService'

export default function AdminCitas() {
  const { datos: citas, cargando, error, setDatos, setError } = useListaRemota(listarCitas)
  const [guardando, setGuardando] = useState(false)
  async function cambiarEstado(id, estado) {
    if (guardando) return
    setGuardando(true); setError('')
    try { const cita = await actualizarEstadoCita(id, estado); setDatos(a => a.map(x => x.id === id ? cita : x)) }
    catch (e) { setError(e.response?.data?.mensaje || 'No se pudo actualizar la cita') }
    finally { setGuardando(false) }
  }

  return (
    <PlantillaAdmin>
      <h1 className="mb-2">Administración de citas</h1>
      <p className="text-muted">
        Revisa las solicitudes y actualiza su estado.
      </p>

      {cargando && <p role="status">Cargando datos...</p>}
      {error && <div className="alert alert-danger" role="alert">{error}</div>}
      <div className="card card-body shadow-sm">
        <TablaCitas citas={citas} onCambiarEstado={cambiarEstado} guardando={guardando} />
      </div>
    </PlantillaAdmin>
  )
}
