import { Link } from 'react-router-dom'
import { useProductos } from '../context/useProductos'
import useAuth from '../context/useAuth'
import useListaRemota from '../context/useListaRemota'
import { listarServicios } from '../services/servicioService'
import { listarMisCitas } from '../services/citaService'
import { listarAvisos } from '../services/clinicaService'
import { normalizarRol } from '../utils/roles'
import { emojiServicio } from '../utils/iconosCatalogo'
import TarjetaProducto from '../components/molecules/TarjetaProducto'
import EtiquetaEstadoCita from '../components/atoms/EtiquetaEstadoCita'
import GaleriaMascotas from '../components/molecules/GaleriaMascotas'

function ResumenCliente() {
  const citas = useListaRemota(listarMisCitas)
  const avisos = useListaRemota(listarAvisos)
  return <aside className="hp-home-aside">
    <section className="card p-4"><h2 className="h5">Mis citas</h2>
      {citas.cargando ? <p role="status">Cargando citas…</p> : citas.error ? <p role="alert">{citas.error}</p> : citas.datos.length ? citas.datos.slice(0,3).map(c=><div key={c.id} className="hp-list-item"><strong>{c.nombreMascota}</strong><span>{c.fecha} · {c.hora}</span><EtiquetaEstadoCita estado={c.estado} /></div>) : <p className="text-muted">No hay citas registradas.</p>}
      <Link to="/mis-citas" className="btn btn-outline-success">Ver mis citas</Link>
    </section>
    <section className="card p-4"><h2 className="h5">Avisos de vacunación</h2>
      {avisos.cargando ? <p role="status">Cargando avisos…</p> : avisos.error ? <p role="alert">{avisos.error}</p> : avisos.datos.length ? avisos.datos.slice(0,3).map((a,i)=><div key={`${a.mascotaId}-${a.vacuna}-${i}`} className="hp-list-item"><strong>{a.nombre} · {a.vacuna}</strong><span>{a.proximaVacuna}</span></div>) : <p className="text-muted">No hay avisos pendientes.</p>}
      <Link to="/clinica" className="btn btn-outline-success">Consultar fichas</Link>
    </section>
  </aside>
}

export default function Inicio() {
  const { productos, cargando, error } = useProductos()
  const { usuario, estaAutenticado } = useAuth()
  const cliente = estaAutenticado && normalizarRol(usuario?.rol) === 'dueno_mascota'
  const servicios = useListaRemota(listarServicios)
  return <div className="hp-home">
    <section className="hp-hero"><div><span className="hp-kicker">♥ Salud y bienestar animal</span><h1>Bienvenido a <em>Happy Paws</em></h1><p>Cuida la salud de tus mascotas en un solo lugar. Consulta servicios, productos e historial veterinario.</p><div className="d-flex flex-wrap gap-2"><Link to="/servicios" className="btn btn-success">Ver servicios</Link>{cliente&&<Link to="/solicitar-cita" className="btn btn-outline-success">Solicitar una cita</Link>}{estaAutenticado ? <Link to="/clinica" className="btn btn-outline-success">Fichas clínicas</Link> : <Link to="/registro" className="btn btn-outline-success">Crear mi cuenta</Link>}</div></div><GaleriaMascotas /></section>
    <div className={`hp-home-grid ${cliente?'':'hp-home-wide'}`}>
      <div className="hp-home-main">
        <section aria-labelledby="servicios-destacados"><div className="hp-section-heading"><h2 id="servicios-destacados">Servicios destacados</h2><Link to="/servicios">Ver todos →</Link></div>
          {servicios.cargando && <p role="status">Cargando servicios…</p>}{servicios.error&&<p role="alert">{servicios.error}</p>}{!servicios.cargando&&!servicios.error&&!servicios.datos.length&&<p>No hay servicios registrados.</p>}
          <div className="hp-service-grid">{servicios.datos.slice(0,4).map(s=><Link className="card hp-service-tile" to={`/servicios/${encodeURIComponent(s.id)}`} key={s.id}><span aria-hidden="true">{s.emoji||emojiServicio(s.categoria)}</span><strong>{s.nombre}</strong><small>{s.categoria}</small></Link>)}</div>
        </section>
        <section aria-labelledby="productos-destacados"><div className="hp-section-heading"><h2 id="productos-destacados">Productos destacados</h2><Link to="/productos">Ver catálogo completo →</Link></div>{cargando&&<p role="status">Cargando productos…</p>}{error&&<div className="alert alert-danger" role="alert">{error}</div>}{!cargando&&!error&&!productos.length&&<p>No hay productos registrados.</p>}<div className="row g-3">{productos.slice(0,3).map(p=><div className="col-12 col-md-6 col-xl-4" key={p.id}><TarjetaProducto producto={p}/></div>)}</div></section>
      </div>
      {cliente&&<ResumenCliente/>}
    </div>
  </div>
}
