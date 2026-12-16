import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import Login from './Login'
import Registro from './Registro'
import TemaProvider from '../context/TemaProvider'
import useAuth from '../context/useAuth'
import AccesoPage from '../test/pages/AccesoPage'

vi.mock('../context/useAuth',()=>({default:vi.fn()}))
const iniciarSesion=vi.fn()
const page=new AccesoPage()
function mostrar(Component=Login,ruta='/login') {
  return render(<TemaProvider><MemoryRouter initialEntries={[ruta]}><Component/></MemoryRouter></TemaProvider>)
}
beforeEach(()=>{
  localStorage.clear()
  iniciarSesion.mockReset()
  useAuth.mockReturnValue({iniciarSesion,estaAutenticado:false,verificandoSesion:false,errorValidacion:''})
})
afterEach(()=>{cleanup();localStorage.clear();delete document.documentElement.dataset.bsTheme})

describe('Acceso y preferencias visuales',()=>{
  it('selecciona modo oscuro antes de iniciar sesión',async()=>{
    mostrar();page.elegirTema('Modo oscuro')
    await waitFor(()=>expect(document.documentElement.dataset.bsTheme).toBe('dark'))
    expect(page.opcionTema('Modo oscuro')).toHaveAttribute('aria-pressed','true')
    expect(localStorage.getItem('happyPawsTema')).toBe('dark')
  })
  it('restaura el tema al montar nuevamente y permite volver al modo claro',async()=>{
    localStorage.setItem('happyPawsTema','dark');const vista=mostrar();vista.unmount();mostrar()
    expect(page.opcionTema('Modo oscuro')).toHaveAttribute('aria-pressed','true')
    page.elegirTema('Modo claro');await waitFor(()=>expect(localStorage.getItem('happyPawsTema')).toBe('light'))
  })
  it('cambiar tema no modifica claves de sesión',()=>{
    localStorage.setItem('happyPawsToken','token-de-prueba');localStorage.setItem('sesionActual','sesion-de-prueba')
    mostrar();page.elegirTema('Modo oscuro')
    expect(localStorage.getItem('happyPawsToken')).toBe('token-de-prueba')
    expect(localStorage.getItem('sesionActual')).toBe('sesion-de-prueba')
  })
  it('mantiene el formulario de login y muestra el error real de autenticación',async()=>{
    iniciarSesion.mockResolvedValue({ok:false,mensaje:'Credenciales inválidas'})
    mostrar();page.completarCredenciales('prueba@example.com','clave-ficticia');page.ingresar()
    await waitFor(()=>expect(iniciarSesion).toHaveBeenCalledWith('prueba@example.com','clave-ficticia'))
    expect(await screen.findByRole('alert')).toHaveTextContent('Credenciales inválidas')
  })
  it('permite mostrar la contraseña en el acceso',()=>{
    mostrar()
    const contrasena = screen.getByLabelText('Contraseña')
    expect(contrasena).toHaveAttribute('type','password')

    fireEvent.click(screen.getByRole('button',{name:'Mostrar contraseña'}))
    expect(contrasena).toHaveAttribute('type','text')
  })
  it('registro reutiliza la preferencia de tema',()=>{
    localStorage.setItem('happyPawsTema','dark');mostrar(Registro,'/registro')
    expect(screen.getByRole('heading',{name:'Crea tu cuenta'})).toBeInTheDocument()
    expect(page.opcionTema('Modo oscuro')).toHaveAttribute('aria-pressed','true')
    expect(screen.getByLabelText('Confirmar contraseña')).toBeInTheDocument()
  })
  it('permite mostrar por separado la contraseña y su confirmación al registrarse',()=>{
    mostrar(Registro,'/registro')
    const contrasena = screen.getByLabelText('Contraseña')
    const confirmacion = screen.getByLabelText('Confirmar contraseña')

    fireEvent.click(screen.getByRole('button',{name:'Mostrar contraseña'}))
    fireEvent.click(screen.getByRole('button',{name:'Mostrar confirmación de contraseña'}))

    expect(contrasena).toHaveAttribute('type','text')
    expect(confirmacion).toHaveAttribute('type','text')
  })
})
