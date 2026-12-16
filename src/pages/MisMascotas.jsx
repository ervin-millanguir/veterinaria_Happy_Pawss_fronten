import { useState } from 'react'
import { Link } from 'react-router-dom'
import useAuth from '../context/useAuth'
import useListaRemota from '../context/useListaRemota'
import { listarMascotas, registrarMiMascota } from '../services/clinicaService'
import FormularioMascota from '../components/organisms/FormularioMascota'

export default function MisMascotas() {
  const { usuario } = useAuth()
  return <ContenidoMascotas key={usuario?.id} />
}

function ContenidoMascotas() {
  const { datos: mascotas, cargando, error, recargar } = useListaRemota(listarMascotas)
  const [guardando, setGuardando] = useState(false)
  const [errorGuardado, setErrorGuardado] = useState('')
  const [aviso, setAviso] = useState('')
  async function guardar(datos) {
    if (guardando) return false
    setGuardando(true); setErrorGuardado(''); setAviso('')
    try {
      const mascota = await registrarMiMascota(datos)
      setAviso(`${mascota.nombre} quedó registrada. Ya puedes solicitar una cita.`)
      await recargar()
      return true
    } catch (e) {
      setErrorGuardado(e.response?.data?.mensaje || 'No se pudo confirmar el registro. Consulta la lista antes de volver a enviarlo.')
      return false
    } finally { setGuardando(false) }
  }
  return <section className="container py-4">
    <h1 className="text-success">Mis mascotas</h1>
    {aviso && <p role="status" className="alert alert-success">{aviso}</p>}
    {errorGuardado && <p role="alert" className="alert alert-danger">{errorGuardado}</p>}
    <FormularioMascota onGuardar={guardar} guardando={guardando} />
    <h2 className="h4">Mascotas registradas</h2>
    {cargando ? <p role="status">Cargando mascotas…</p> : error ? <div role="alert" className="alert alert-danger">{error} <button type="button" className="btn btn-outline-danger" onClick={recargar}>Volver a consultar</button></div> : mascotas.length === 0 ? <p>Aún no tienes mascotas registradas.</p> :
      <div className="row g-3">{mascotas.map(m => <article className="col-md-6 col-lg-4" key={m.id}>
        <div className="card card-body h-100 shadow-sm"><h3 className="h5">{m.nombre}</h3><p>{m.especie} · {m.raza || 'Raza no registrada'}</p>
          <Link className="btn btn-success" to={`/solicitar-cita?mascota=${m.id}`}>Solicitar cita para {m.nombre}</Link>
        </div>
      </article>)}</div>}
    <Link className="btn btn-outline-success mt-4" to="/clinica">Consultar historial y vacunas</Link>
  </section>
}
