import { useState } from 'react'
import { especiesMascota, validarMascota } from '../../utils/mascotas'

export default function FormularioMascota({ onGuardar, guardando }) {
  const [datos, setDatos] = useState({ nombre: '', especie: '', raza: '' })
  const [errores, setErrores] = useState({})
  function cambiar(e) {
    setDatos(actual => ({ ...actual, [e.target.name]: e.target.value }))
    setErrores(actual => ({ ...actual, [e.target.name]: '' }))
  }
  async function enviar(e) {
    e.preventDefault()
    if (guardando) return
    const validacion = validarMascota(datos)
    setErrores(validacion)
    if (Object.keys(validacion).length) return
    if (await onGuardar({ nombre: datos.nombre.trim(), especie: datos.especie, raza: datos.raza.trim() })) {
      setDatos({ nombre: '', especie: '', raza: '' })
    }
  }
  return <form className="card card-body shadow-sm mb-4" onSubmit={enviar} noValidate>
    <h2 className="h4">Registrar mi mascota</h2>
    <p>Estos datos identifican a tu mascota. El personal veterinario registra su atención clínica.</p>
    <fieldset disabled={guardando}>
      <label className="form-label" htmlFor="mascota-nombre">Nombre de la mascota</label>
      <input id="mascota-nombre" name="nombre" className={`form-control${errores.nombre ? ' is-invalid' : ''}`} value={datos.nombre} onChange={cambiar} maxLength={100} required aria-invalid={!!errores.nombre} aria-describedby={errores.nombre ? 'mascota-nombre-error' : undefined} />
      {errores.nombre && <p id="mascota-nombre-error" className="invalid-feedback">{errores.nombre}</p>}
      <label className="form-label mt-3" htmlFor="mascota-especie">Especie</label>
      <select id="mascota-especie" name="especie" className={`form-select${errores.especie ? ' is-invalid' : ''}`} value={datos.especie} onChange={cambiar} required aria-invalid={!!errores.especie} aria-describedby={errores.especie ? 'mascota-especie-error' : undefined}>
        <option value="">Selecciona una especie</option>
        {especiesMascota.map(especie => <option key={especie}>{especie}</option>)}
      </select>
      {errores.especie && <p id="mascota-especie-error" className="invalid-feedback">{errores.especie}</p>}
      <label className="form-label mt-3" htmlFor="mascota-raza">Raza (opcional)</label>
      <input id="mascota-raza" name="raza" className={`form-control${errores.raza ? ' is-invalid' : ''}`} value={datos.raza} onChange={cambiar} maxLength={100} />
      {errores.raza && <p className="invalid-feedback">{errores.raza}</p>}
      <button className="btn btn-success mt-3" type="submit">{guardando ? 'Guardando…' : 'Guardar mascota'}</button>
    </fieldset>
  </form>
}
