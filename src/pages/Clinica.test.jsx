import { render, screen, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import Clinica from './Clinica'
import { MemoryRouter } from 'react-router-dom'
import api from '../services/api'
import useAuth from '../context/useAuth'
vi.mock('../services/api',()=>({default:{get:vi.fn(),post:vi.fn(),put:vi.fn()}}))
vi.mock('../context/useAuth',()=>({default:vi.fn()}))
beforeEach(()=>{vi.clearAllMocks();api.get.mockResolvedValue({data:[]})})
describe('Fichas clínicas por rol',()=>{
 it('dueño consulta sus fichas sin controles de escritura',async()=>{useAuth.mockReturnValue({usuario:{rol:'dueno_mascota'}});render(<MemoryRouter><Clinica/></MemoryRouter>);expect(screen.getByText('Mis mascotas')).toBeTruthy();expect(screen.queryByText('Registrar mascota')).toBeNull();await waitFor(()=>expect(api.get).toHaveBeenCalledWith('/clinica/mascotas'))})
 it('recepción puede registrar fichas sin reportes de administrador',async()=>{useAuth.mockReturnValue({usuario:{rol:'recepcionista'}});render(<MemoryRouter><Clinica/></MemoryRouter>);expect(screen.getByText('Registrar mascota')).toBeTruthy();expect(screen.queryByText('Reporte de atenciones')).toBeNull();await waitFor(()=>expect(api.get).toHaveBeenCalledWith('/citas'))})
 it('administrador dispone de reportes y selección de dueños',async()=>{useAuth.mockReturnValue({usuario:{rol:'ADMIN'}});render(<MemoryRouter><Clinica/></MemoryRouter>);expect(screen.getByText('Reporte de atenciones')).toBeTruthy();await waitFor(()=>expect(api.get).toHaveBeenCalledWith('/usuarios'))})
})
