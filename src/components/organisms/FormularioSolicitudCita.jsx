
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { listarMascotas } from '../../services/clinicaService'
import { validarSolicitudCita } from '../../utils/mascotas'
import { listarServicios } from '../../services/servicioService'
import useListaRemota from '../../context/useListaRemota'

const datosIniciales = {
  servicioId: '',
  mascotaId: '',
  fecha: '',
  hora: '',
  motivo: '',
}

function obtenerFechaMinima() {
  const fecha = new Date()
  const anio = fecha.getFullYear()
  const mes = String(fecha.getMonth() + 1).padStart(2, '0')
  const dia = String(fecha.getDate()).padStart(2, '0')

  return `${anio}-${mes}-${dia}`
}

export default function FormularioSolicitudCita({
  onSolicitar,
  servicioInicial = '',
  mascotaInicial = '',
  guardando = false,
}) {
  const [datos, setDatos] = useState({
    ...datosIniciales,
    servicioId: String(servicioInicial),
    mascotaId: String(mascotaInicial),
  })

  const [errores, setErrores] = useState({})
  const { datos: servicios, cargando, error } = useListaRemota(listarServicios)

  const listaMascotas = useListaRemota(listarMascotas)

  function manejarCambio(event) {
    const { name, value } = event.target

    setDatos((actuales) => ({
      ...actuales,
      [name]: value,
    }))

    setErrores((actuales) => ({
      ...actuales,
      [name]: '',
    }))
  }

  function manejarEnvio(event) {
    event.preventDefault()

    if (guardando || cargando || listaMascotas.cargando || error || listaMascotas.error) return
    const nuevosErrores = validarSolicitudCita(datos, servicios, listaMascotas.datos)
    setErrores(nuevosErrores)

    if (Object.keys(nuevosErrores).length > 0) {
      return
    }

    const solicitud = { ...datos, motivo: datos.motivo.trim() }

    if (typeof onSolicitar !== 'function') {
      setErrores({
        general: 'No se pudo enviar la solicitud. Inténtalo nuevamente.',
      })
      return
    }

    onSolicitar(solicitud)
  }

  return (
    <form className="card card-body shadow-sm" onSubmit={manejarEnvio} noValidate>
      <h2 className="h4 mb-4">Datos de la cita</h2>
      {(cargando || listaMascotas.cargando) && <p role="status">Cargando datos...</p>}
      {listaMascotas.error && <div className="alert alert-danger" role="alert">{listaMascotas.error} <button type="button" className="btn btn-outline-danger" onClick={listaMascotas.recargar}>Volver a consultar mascotas</button></div>}
      {error && <div className="alert alert-danger" role="alert">{error}</div>}

      {errores.general && (
        <div className="alert alert-danger" role="alert">
          {errores.general}
        </div>
      )}

      <label htmlFor="servicioId" className="form-label">
        Servicio veterinario
      </label>
      <select
        id="servicioId"
        name="servicioId"
        className={`form-select mb-2${errores.servicioId ? ' is-invalid' : ''}`}
        value={datos.servicioId}
        onChange={manejarCambio}
        required
      >
        <option value="">Selecciona un servicio</option>
        {servicios.map((servicio) => (
          <option key={servicio.id} value={servicio.id}>
            {servicio.nombre}
          </option>
        ))}
      </select>
      {errores.servicioId && (
        <div className="invalid-feedback d-block mb-3">
          {errores.servicioId}
        </div>
      )}

      <label htmlFor="mascotaId" className="form-label mt-3">Mi mascota</label>
      <select id="mascotaId" name="mascotaId" className={`form-select${errores.mascotaId ? ' is-invalid' : ''}`} value={datos.mascotaId} onChange={manejarCambio} required aria-invalid={!!errores.mascotaId} aria-describedby={errores.mascotaId ? 'cita-mascota-error' : undefined}>
        <option value="">Selecciona tu mascota</option>
        {listaMascotas.datos.map(m => <option key={m.id} value={m.id}>{m.nombre} · {m.especie}</option>)}
      </select>
      {errores.mascotaId && <div id="cita-mascota-error" className="invalid-feedback">{errores.mascotaId}</div>}
      {!listaMascotas.cargando && !listaMascotas.error && listaMascotas.datos.length === 0 && <p className="mt-2">Registra una mascota antes de solicitar atención.</p>}
      <Link className="d-inline-block mt-2" to="/mis-mascotas">Registrar o consultar mis mascotas</Link>

      <div className="row mt-3">
        <div className="col-md-6">
          <label htmlFor="fecha" className="form-label">
            Fecha
          </label>
          <input
            id="fecha"
            name="fecha"
            type="date"
            min={obtenerFechaMinima()}
            className={`form-control${errores.fecha ? ' is-invalid' : ''}`}
            value={datos.fecha}
            onChange={manejarCambio}
            required
          />
          {errores.fecha && (
            <div className="invalid-feedback">{errores.fecha}</div>
          )}
        </div>

        <div className="col-md-6">
          <label htmlFor="hora" className="form-label">
            Hora
          </label>
          <input
            id="hora"
            name="hora"
            type="time"
            className={`form-control${errores.hora ? ' is-invalid' : ''}`}
            value={datos.hora}
            onChange={manejarCambio}
            required
          />
          {errores.hora && (
            <div className="invalid-feedback">{errores.hora}</div>
          )}
        </div>
      </div>

      <label htmlFor="motivo" className="form-label mt-3">
        Motivo de la consulta
      </label>
      <textarea
        id="motivo"
        name="motivo"
        rows="3"
        maxLength={1000}
        className={`form-control${errores.motivo ? ' is-invalid' : ''}`}
        value={datos.motivo}
        onChange={manejarCambio}
        placeholder="Describe brevemente el motivo de la cita"
        required
      />
      {errores.motivo && (
        <div className="invalid-feedback">{errores.motivo}</div>
      )}

      <button type="submit" className="btn btn-success mt-4" disabled={guardando || cargando || listaMascotas.cargando || !!error || !!listaMascotas.error || listaMascotas.datos.length === 0}>
        Solicitar cita
      </button>
    </form>
  )
}
