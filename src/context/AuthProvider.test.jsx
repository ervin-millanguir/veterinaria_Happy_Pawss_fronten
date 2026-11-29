import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { act, cleanup, render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import AuthProvider from './AuthProvider'
import RutaProtegida from '../components/organisms/RutaProtegida'
import api from '../services/api'
vi.mock('../services/api', () => ({ default:{get:vi.fn()} }))
const admin={id:1,rol:'administrador',nombre:'Prueba'}
function guardar() {
  const exp=Math.floor(Date.now()/1000)+3600
  localStorage.setItem('happyPawsToken',`header.${btoa(JSON.stringify({exp}))}.firma`)
  localStorage.setItem('sesionActual',JSON.stringify(admin))
}
function vista() { return render(<MemoryRouter initialEntries={['/admin']}><AuthProvider><Routes><Route path="/admin" element={<RutaProtegida rolesPermitidos={['administrador']}><div>Contenido administrativo</div></RutaProtegida>}/><Route path="/login" element={<div>Login</div>}/></Routes></AuthProvider></MemoryRouter>) }
describe('revalidación de sesión protegida',()=>{
  beforeEach(()=>{localStorage.clear();vi.resetAllMocks()})
  afterEach(cleanup)
  it('espera el perfil remoto antes de mostrar administración',async()=>{
    guardar(); let resolver; api.get.mockImplementation(()=>new Promise(r=>{resolver=r}))
    vista(); expect(screen.getByRole('status')).toHaveTextContent('Verificando sesión')
    expect(screen.queryByText('Contenido administrativo')).not.toBeInTheDocument()
    await act(async()=>resolver({data:{usuario:admin}}))
    expect(screen.getByText('Contenido administrativo')).toBeInTheDocument()
  })
  it('bloquea si el rol remoto cambió',async()=>{
    guardar();api.get.mockResolvedValue({data:{usuario:{...admin,rol:'recepcionista'}}});vista()
    expect(await screen.findByText('Acceso denegado')).toBeInTheDocument()
    expect(screen.queryByText('Contenido administrativo')).not.toBeInTheDocument()
  })
  it('bloquea ante una caída de red sin eliminar el JWT',async()=>{
    guardar();api.get.mockRejectedValue(new Error('red'));vista()
    expect(await screen.findByRole('alert')).toHaveTextContent('No se pudo verificar')
    expect(localStorage.getItem('happyPawsToken')).toBeTruthy()
    expect(screen.queryByText('Contenido administrativo')).not.toBeInTheDocument()
  })
})
