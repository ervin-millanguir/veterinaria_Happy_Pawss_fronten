import { Link } from 'react-router-dom'
import useListaRemota from '../context/useListaRemota'
import PlantillaAdmin from '../components/templates/PlantillaAdmin'
import { listarUsuarios } from '../services/authService'
import { listarCitas } from '../services/citaService'
import { listarServicios } from '../services/servicioService'
import { listarMascotas, listarAvisos } from '../services/clinicaService'
import { useProductos } from '../context/useProductos'
import EtiquetaEstadoCita from '../components/atoms/EtiquetaEstadoCita'
import GaleriaMascotas from '../components/molecules/GaleriaMascotas'

function valor(consulta, contar = datos=>datos.length) {
  return consulta.cargando ? '…' : consulta.error ? '—' : contar(consulta.datos)
}
const estados = ['pendiente','confirmada','atendida','cancelada']

export default function AdminDashboard() {
  const usuarios=useListaRemota(listarUsuarios), citas=useListaRemota(listarCitas)
  const servicios=useListaRemota(listarServicios), mascotas=useListaRemota(listarMascotas), avisos=useListaRemota(listarAvisos)
  const productos=useProductos()
  const indicadores=[['♙','Usuarios activos',valor(usuarios,u=>u.filter(x=>x.activo===true).length),'/admin/usuarios'],['▤','Citas pendientes',valor(citas,c=>c.filter(x=>x.estado?.toLowerCase()==='pendiente').length),'/admin/citas'],['♡','Mascotas registradas',valor(mascotas),'/clinica'],['✚','Avisos de vacunación',valor(avisos),'/clinica']]
  const errores=[['Usuarios',usuarios.error],['Citas',citas.error],['Servicios',servicios.error],['Productos',productos.error],['Mascotas',mascotas.error],['Vacunación',avisos.error]].filter(([,e])=>e)
  const recientes=[...citas.datos].sort((a,b)=>Number(b.id)-Number(a.id)).slice(0,5)
  return <PlantillaAdmin>
    <section className="hp-hero hp-hero-admin"><div><span className="hp-kicker">Panel administrativo</span><h1>¡Bienvenido, <em>Administrador!</em></h1><p>Gestiona usuarios, citas y el bienestar de las mascotas.</p></div><GaleriaMascotas/></section>
    {errores.length>0&&<div className="alert alert-warning mt-3" role="alert">No se pudieron cargar: {errores.map(([nombre])=>nombre).join(', ')}. Los indicadores no disponibles se muestran con un guion.</div>}
    <div className="hp-kpi-grid">{indicadores.map(([icono,titulo,n,ruta])=><Link to={ruta} className="card hp-kpi" key={titulo}><span aria-hidden="true" className="hp-kpi-icon">{icono}</span><span><small>{titulo}</small><strong>{n}</strong></span></Link>)}</div>
    <div className="hp-dashboard-grid">
      <section className="card p-4"><h2 className="h5">Citas por estado</h2>{citas.cargando?<p role="status">Cargando…</p>:citas.error?<p>Datos no disponibles.</p>:citas.datos.length===0?<p>No hay citas registradas.</p>:estados.map(estado=>{const n=citas.datos.filter(c=>c.estado?.toLowerCase()===estado).length;return <div key={estado} className="hp-chart-row"><div className="d-flex justify-content-between"><EtiquetaEstadoCita estado={estado}/><strong>{n}</strong></div><progress value={n} max={citas.datos.length} aria-label={`Citas ${estado}`} /></div>})}</section>
      <section className="card p-4"><h2 className="h5">Accesos rápidos</h2><div className="hp-action-grid"><Link className="btn btn-outline-success" to="/admin/usuarios">Gestionar usuarios</Link><Link className="btn btn-outline-success" to="/admin/citas">Gestionar citas</Link><Link className="btn btn-outline-success" to="/admin/productos">Productos ({productos.cargando?'…':productos.error?'—':productos.productos.length})</Link><Link className="btn btn-outline-success" to="/admin/servicios">Servicios ({valor(servicios)})</Link><Link className="btn btn-outline-success" to="/clinica">Fichas y reportes</Link></div></section>
      <section className="card p-4"><div className="hp-section-heading"><h2 className="h5">Solicitudes recientes</h2><Link to="/admin/citas">Ver todas →</Link></div>{citas.cargando?<p role="status">Cargando…</p>:citas.error?<p>Datos no disponibles.</p>:!recientes.length?<p>No hay solicitudes registradas.</p>:<div className="table-responsive"><table className="table align-middle mb-0"><thead><tr><th>Mascota</th><th>Servicio</th><th>Fecha</th><th>Estado</th></tr></thead><tbody>{recientes.map(c=><tr key={c.id}><td>{c.nombreMascota}</td><td>{c.servicio}</td><td>{c.fecha}</td><td><EtiquetaEstadoCita estado={c.estado}/></td></tr>)}</tbody></table></div>}</section>
      <section className="card p-4"><h2 className="h5">Próximos avisos</h2>{avisos.cargando?<p role="status">Cargando…</p>:avisos.error?<p>Datos no disponibles.</p>:!avisos.datos.length?<p>No hay avisos pendientes.</p>:avisos.datos.slice(0,5).map((a,i)=><div className="hp-list-item" key={`${a.mascotaId}-${a.vacuna}-${i}`}><strong>{a.nombre} · {a.vacuna}</strong><span>{a.proximaVacuna}</span></div>)}<Link to="/clinica">Ver módulo clínico →</Link></section>
    </div>
  </PlantillaAdmin>
}
