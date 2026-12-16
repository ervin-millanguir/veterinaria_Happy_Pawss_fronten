import useAuth from '../../context/useAuth'
import { NavLink, Link, useNavigate } from 'react-router-dom'
import Marca from '../atoms/Marca'
import SelectorTema from '../atoms/SelectorTema'

const enlaces = [
  {to:'/admin',texto:'Resumen',icono:'▦',exacto:true},
  {to:'/admin/usuarios',texto:'Usuarios',icono:'♙'},
  {to:'/admin/contactos',texto:'Consultas de contacto',icono:'✉'},
  {to:'/admin/citas',texto:'Citas',icono:'▤'},
  {to:'/admin/productos',texto:'Productos',icono:'▧'},
  {to:'/admin/categorias',texto:'Categorías',icono:'▦'},
  {to:'/admin/servicios',texto:'Servicios',icono:'✚'},
  {to:'/clinica',texto:'Fichas clínicas',icono:'♡'},
]
export default function PlantillaAdmin({ children }) {
  const { esAdministrador, usuario, cerrarSesion } = useAuth()
  const navegar = useNavigate()
  function salir(){cerrarSesion();navegar('/login',{replace:true})}
  return <div className="hp-admin-shell">
    <aside className="hp-sidebar"><Link to={esAdministrador?'/admin':'/admin/citas'} aria-label="Happy Paws administración"><Marca/></Link><span className="hp-sidebar-label">Administración</span><nav aria-label="Administración">{enlaces.filter(e=>esAdministrador||['/admin/citas','/clinica'].includes(e.to)).map(e=><NavLink key={e.to} to={e.to} end={e.exacto}><span aria-hidden="true">{e.icono}</span>{e.texto}</NavLink>)}<Link to="/inicio">← Volver al sitio</Link></nav></aside>
    <div className="hp-admin-content"><header className="hp-admin-top"><SelectorTema compacto/><div className="d-flex flex-wrap align-items-center gap-2"><span>{usuario?.nombre || (esAdministrador?'Administrador':'Recepción')}</span><button type="button" className="btn btn-outline-danger btn-sm" onClick={salir}>Cerrar sesión</button></div></header><main className="hp-admin-main">{children}</main><footer className="hp-admin-footer">Happy Paws · Panel de administración</footer></div>
  </div>
}
