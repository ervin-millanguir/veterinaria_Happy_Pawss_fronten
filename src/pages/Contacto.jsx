import { useState } from 'react'
import { Link } from 'react-router-dom'
import { validarContacto } from '../utils/contacto'
import { enviarContacto } from '../services/contactoService'
const vacio = { nombre: '', correo: '', mensaje: '' }
export default function Contacto() {
  const [datos, setDatos] = useState(vacio)
  const [errores, setErrores] = useState({})
  const [enviando, setEnviando] = useState(false)
  const [error, setError] = useState('')
  const [comprobante, setComprobante] = useState(null)
  async function enviar(e) {
    e.preventDefault()
    if (enviando) return
    setError(''); setComprobante(null)
    const problemas = validarContacto(datos); setErrores(problemas)
    if (Object.keys(problemas).length) return
    setEnviando(true)
    try {
      const respuesta = await enviarContacto(datos)
      setComprobante(respuesta); setDatos(vacio)
    } catch (e) { setError(e.response?.data?.mensaje || 'No se pudo confirmar el envío. Conservamos tu consulta para que puedas revisarla.') }
    finally { setEnviando(false) }
  }
  function cambiar(e) {
    setDatos(actual => ({ ...actual, [e.target.name]: e.target.value }))
    setErrores(actual => ({ ...actual, [e.target.name]: '' }))
  }
  return <section className="hp-public-page">
    <header className="hp-hero"><div><span className="hp-kicker">Estamos para orientarte</span><h1>Conversemos</h1><p>Envíanos una consulta general sobre el uso de Happy Paws.</p></div></header>
    <div className="row g-4 mt-1"><div className="col-lg-8">
      {comprobante && <div className="alert alert-success" role="status">Tu consulta quedó registrada con el número #{comprobante.id}.</div>}
      {error && <div className="alert alert-danger" role="alert">{error}</div>}
      <form className="card card-body p-4" onSubmit={enviar} noValidate>
        <fieldset disabled={enviando}>
          <legend className="h4">Escríbenos</legend>
          {[['nombre', 'Nombre', 'text', 120], ['correo', 'Correo electrónico', 'email', 254], ['mensaje', 'Tu consulta', 'textarea', 2000]].map(([key, label, type, max]) => <div className="mb-3" key={key}>
            <label className="form-label" htmlFor={`contacto-${key}`}>{label}</label>
            {type === 'textarea' ? <textarea id={`contacto-${key}`} name={key} rows={5} maxLength={max} required value={datos[key]} onChange={cambiar} className={`form-control${errores[key] ? ' is-invalid' : ''}`} aria-invalid={!!errores[key]} aria-describedby={errores[key] ? `contacto-${key}-error` : undefined} /> :
              <input id={`contacto-${key}`} name={key} type={type} maxLength={max} required autoComplete={key === 'correo' ? 'email' : 'name'} value={datos[key]} onChange={cambiar} className={`form-control${errores[key] ? ' is-invalid' : ''}`} aria-invalid={!!errores[key]} aria-describedby={errores[key] ? `contacto-${key}-error` : undefined} />}
            {errores[key] && <p id={`contacto-${key}-error`} className="invalid-feedback">{errores[key]}</p>}
          </div>)}
          <p className="small text-muted">No incluyas contraseñas, datos de pago ni antecedentes clínicos sensibles. Esta consulta no reserva una cita ni envía un correo automático.</p>
          <button className="btn btn-success" type="submit">{enviando ? 'Enviando…' : 'Enviar consulta'}</button>
        </fieldset>
      </form>
    </div><aside className="col-lg-4"><div className="card card-body p-4"><h2 className="h4">¿Buscas atención?</h2><p>Revisa el catálogo y solicita una cita desde tu cuenta.</p><Link className="btn btn-outline-success mb-3" to="/servicios">Conocer servicios</Link><Link className="btn btn-success" to="/solicitar-cita">Solicitar una cita</Link><Link className="mt-3" to="/ubicacion">Ver mapa de ubicación</Link></div></aside></div>
  </section>
}
