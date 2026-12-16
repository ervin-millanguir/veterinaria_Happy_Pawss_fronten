import { useEffect, useState } from 'react'
import PlantillaAdmin from '../components/templates/PlantillaAdmin'
import { listarContactos } from '../services/contactoService'
export default function AdminContactos() {
  const [pagina, setPagina] = useState(1)
  const [datos, setDatos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  useEffect(() => {
    let vigente = true
    setCargando(true); setError(''); setDatos([])
    listarContactos(pagina).then(r => { if (vigente) setDatos(r) })
      .catch(e => { if (vigente) setError(e.response?.data?.mensaje || 'No se pudieron consultar los mensajes.') })
      .finally(() => { if (vigente) setCargando(false) })
    return () => { vigente = false }
  }, [pagina])
  return <PlantillaAdmin><h1>Consultas de contacto</h1><p>Mensajes registrados desde el formulario público.</p>
    {cargando ? <p role="status">Cargando consultas…</p> : error ? <p className="alert alert-danger" role="alert">{error}</p> : datos.length === 0 ? <p>No hay consultas en esta página.</p> : <div className="d-grid gap-3">{datos.map(m => <article className="card card-body hp-contact-message" key={m.id}><h2 className="h5">Consulta #{m.id} · {m.nombre}</h2><p>{m.correo} · {new Date(m.creadoEn).toLocaleString('es-CL')}</p><p className="mb-0 hp-message-text">{m.mensaje}</p></article>)}</div>}
    <nav className="d-flex align-items-center gap-3 mt-4" aria-label="Páginas de consultas"><button className="btn btn-outline-success" disabled={cargando || pagina === 1} onClick={() => setPagina(p => p - 1)}>Anterior</button><span>Página {pagina}</span><button className="btn btn-outline-success" disabled={cargando || !!error || datos.length < 20} onClick={() => setPagina(p => p + 1)}>Siguiente</button></nav>
  </PlantillaAdmin>
}
