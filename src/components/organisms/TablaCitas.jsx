import { useState } from 'react'

export default function TablaCitas({ citas = [], onCambiarEstado, onCambiarHorario, guardando = false }) {
  const [edicion, setEdicion] = useState(null)
  if (citas.length === 0) {
    return <div className="alert alert-info">No hay citas registradas.</div>
  }

  return (
    <div className="table-responsive">
      <table className="table table-striped table-hover align-middle">
        <thead className="table-success">
          <tr>
            <th>Servicio</th>
            <th>Mascota</th>
            <th>Fecha</th>
            <th>Hora</th>
            <th>Estado</th>
            <th>Acción</th>
          </tr>
        </thead>
        <tbody>
          {citas.map((cita) => (
            <tr key={cita.id}>
              <td>{cita.servicio}</td>
              <td>{cita.nombreMascota}</td>
              <td>{cita.fecha}</td>
              <td>{cita.hora}</td>
              <td>{cita.estado}</td>
              <td>
                <select
                  className="form-select form-select-sm"
                  aria-label={`Cambiar estado de ${cita.nombreMascota}`}
                  value={cita.estado}
                  disabled={guardando}
                  onChange={(event) =>
                    onCambiarEstado?.(cita.id, event.target.value)
                  }
                >
                  <option value="Pendiente">Pendiente</option>
                  <option value="Confirmada">Confirmada</option>
                  <option value="Atendida">Atendida</option>
                  <option value="Cancelada">Cancelada</option>
                </select>
                {['Pendiente','Confirmada'].includes(cita.estado) && <button type="button" className="btn btn-sm btn-outline-primary mt-2" disabled={guardando} onClick={() => setEdicion({id:cita.id, fecha:cita.fecha, hora:cita.hora.slice(0,5)})}>Reagendar</button>}
                {edicion?.id === cita.id && <form className="mt-2 d-grid gap-2" onSubmit={async e => {
                  e.preventDefault(); if (await onCambiarHorario?.(cita.id, edicion.fecha, edicion.hora)) setEdicion(null)
                }}>
                  <label>Fecha<input type="date" className="form-control form-control-sm" required value={edicion.fecha} disabled={guardando} onChange={e => setEdicion({...edicion,fecha:e.target.value})} /></label>
                  <label>Hora<input type="time" className="form-control form-control-sm" required value={edicion.hora} disabled={guardando} onChange={e => setEdicion({...edicion,hora:e.target.value})} /></label>
                  <button className="btn btn-sm btn-success" disabled={guardando}>Confirmar horario</button>
                  <button type="button" className="btn btn-sm btn-outline-secondary" disabled={guardando} onClick={() => setEdicion(null)}>Cancelar edición</button>
                </form>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
