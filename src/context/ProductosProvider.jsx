import { useEffect, useState, useCallback } from 'react'
import * as productoService from '../services/productoService'
import useAuth from './useAuth'
import { ProductosContext } from './ProductosContext.js'
export default function ProductosProvider({ children }) {
  const { estaAutenticado, usuario } = useAuth()
  const idUsuario = usuario?.id
  const [productos, setProductos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const recargar = useCallback(async () => {
    setCargando(true); setError('')
    try { setProductos(await productoService.listarProductos()) }
    catch (e) { setError(e.response?.data?.mensaje || 'No se pudo cargar el catálogo'); throw e }
    finally { setCargando(false) }
  }, [])
  useEffect(() => {
    let vigente = true
    setProductos([]); setError(''); setCargando(estaAutenticado)
    if (estaAutenticado) productoService.listarProductos().then(datos => { if (vigente) setProductos(datos) })
      .catch(e => { if (vigente) setError(e.response?.data?.mensaje || 'No se pudo cargar el catálogo') })
      .finally(() => { if (vigente) setCargando(false) })
    return () => { vigente = false }
  }, [estaAutenticado, idUsuario])
  async function crear(datos) { const p = await productoService.crearProducto(datos); setProductos(a => [...a, p]); return p }
  async function actualizar(id, datos) { const p = await productoService.actualizarProducto(id, datos); setProductos(a => a.map(x => x.id === id ? p : x)); return p }
  async function eliminar(id) { await productoService.eliminarProducto(id); setProductos(a => a.filter(x => x.id !== id)) }
  return <ProductosContext.Provider value={{ productos, crear, actualizar, eliminar, recargar, cargando, error }}>{children}</ProductosContext.Provider>
}
