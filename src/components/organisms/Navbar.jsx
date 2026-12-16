import { normalizarRol } from '../../utils/roles'
import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import useAuth from '../../context/useAuth'
import Marca from '../atoms/Marca'
import SelectorTema from '../atoms/SelectorTema'
const enlaces = [
  {ruta:'/',texto:'Inicio'},
  {ruta:'/nosotros',texto:'Nosotros'},
  {ruta:'/blog',texto:'Blog'},
  {ruta:'/contacto',texto:'Contacto'},
  {ruta:'/servicios',texto:'Servicios'},
  {ruta:'/categorias',texto:'Categorías'},
  {ruta:'/productos',texto:'Productos'},
  {ruta:'/mis-mascotas',texto:'Mis mascotas',sesion:true,cliente:true},
  {ruta:'/solicitar-cita',texto:'Solicitar cita',sesion:true,cliente:true},
  {ruta:'/mis-citas',texto:'Mis citas',sesion:true,cliente:true},
  {ruta:'/clinica',texto:'Fichas',sesion:true},
  {ruta:'/ubicacion',texto:'Ubicación'},
  {ruta:'/mi-cuenta',texto:'Mi cuenta',sesion:true},
  {ruta:'/admin',texto:'Administración',admin:true},
  {ruta:'/admin/usuarios',texto:'Usuarios',admin:true},
  {ruta:'/admin/citas',texto:'Citas',recepcion:true},
]
export default function Navbar() {
  const [abierto,setAbierto]=useState(false)
  const {usuario,estaAutenticado,esAdministrador,cerrarSesion}=useAuth()
  const navegar=useNavigate()
  function salir() { cerrarSesion();setAbierto(false);navegar('/login',{replace:true}) }
  return <nav className='navbar navbar-expand-xxl navbar-happy-paws sticky-top' aria-label='Navegación principal'>
    <div className='container-fluid px-3 px-xl-4'>
      <Link to='/' className='navbar-brand navbar-marca' onClick={()=>setAbierto(false)}><Marca /></Link>
      <button className='navbar-toggler navbar-toggler-happy' type='button' aria-label='Abrir o cerrar menú' aria-expanded={abierto} aria-controls='menu-principal' onClick={()=>setAbierto(!abierto)}><span className='navbar-toggler-icon'/></button>
      <div id='menu-principal' className={`collapse navbar-collapse${abierto?' show':''}`}>
        <ul className='navbar-nav ms-xxl-auto align-items-xxl-center gap-1 py-3 py-xxl-0'>
          {enlaces.filter(e=>(!e.sesion || estaAutenticado) && (!e.admin || esAdministrador) && (!e.cliente || normalizarRol(usuario?.rol) === 'dueno_mascota') && (!e.recepcion || (estaAutenticado && normalizarRol(usuario?.rol) === 'recepcionista'))).map(e=>
            <li className='nav-item' key={e.ruta}><NavLink className={({isActive})=>`nav-link navbar-enlace${isActive?' active':''}`} to={e.ruta} end onClick={()=>setAbierto(false)}>{e.texto}</NavLink></li>
          )}
          <li className='nav-item'><SelectorTema compacto /></li>
          {estaAutenticado ? <>
            <li className='nav-item ms-xl-2'><span className='navbar-saludo'>Hola, {usuario?.nombre} <span className='badge text-bg-secondary ms-1'>{usuario?.rol}</span></span></li>
            <li className='nav-item'><button type='button' className='btn navbar-btn-salir' onClick={salir}>Cerrar sesión</button></li>
          </> : <>
            <li className='nav-item'><NavLink className='nav-link navbar-enlace' to='/registro' onClick={()=>setAbierto(false)}>Registrarse</NavLink></li>
            <li className='nav-item ms-xl-2'><NavLink className='btn navbar-btn-login' to='/login' onClick={()=>setAbierto(false)}>Iniciar sesión</NavLink></li>
          </>}
        </ul>
      </div>
    </div>
  </nav>
}
