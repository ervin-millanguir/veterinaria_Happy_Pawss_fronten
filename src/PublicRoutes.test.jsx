import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { expect, it, vi } from 'vitest'
import App from './App'
import TemaProvider from './context/TemaProvider'
vi.mock('./context/useAuth', () => ({ default: () => ({ usuario: null, estaAutenticado: false, esAdministrador: false }) }))
vi.mock('./context/useProductos', () => ({ useProductos: () => ({ productos: [], cargando: false, error: '' }) }))
vi.mock('./services/api', () => ({ default: { get: vi.fn().mockResolvedValue({ data: [] }) } }))
it.each([
  ['/', 'Bienvenido a Happy Paws'], ['/nosotros', 'Somos Happy Paws'], ['/contacto', 'Conversemos'],
  ['/blog', 'Blog Happy Paws'], ['/productos', 'Productos para mascotas'], ['/servicios', 'Nuestros servicios'],
])('visitante abre %s sin redirección al login', async (ruta, titulo) => {
  render(<TemaProvider><MemoryRouter initialEntries={[ruta]}><App /></MemoryRouter></TemaProvider>)
  expect(await screen.findByRole('heading', { level: 1, name: titulo })).toBeInTheDocument()
})
it.each(['/solicitar-cita', '/mis-mascotas', '/clinica', '/admin/contactos'])('visitante sigue sin acceso a %s', async ruta => {
  render(<TemaProvider><MemoryRouter initialEntries={[ruta]}><App /></MemoryRouter></TemaProvider>)
  expect(await screen.findByRole('heading', { name: '¡Bienvenido de nuevo!' })).toBeInTheDocument()
})
it('blog tiene dos artículos distintos y un detalle accesible directamente', () => {
  const { unmount } = render(<TemaProvider><MemoryRouter initialEntries={['/blog']}><App /></MemoryRouter></TemaProvider>)
  expect(screen.getAllByRole('link', { name: /^Leer:/ })).toHaveLength(2)
  unmount()
  render(<TemaProvider><MemoryRouter initialEntries={['/blog/organiza-la-visita-de-tu-mascota']}><App /></MemoryRouter></TemaProvider>)
  expect(screen.getByRole('heading', { level: 1, name: 'Organiza la próxima visita de tu mascota' })).toBeInTheDocument()
})
