import { useCallback, useEffect, useState } from 'react'
export default function useListaRemota(consultar) {
  const [datos, setDatos] = useState([])
  const [error, setError] = useState('')
  const [cargando, setCargando] = useState(true)
  const recargar = useCallback(async () => {
    setCargando(true); setError('')
    try { setDatos(await consultar()) }
    catch (e) { setError(e.response?.data?.mensaje || 'No se pudo consultar la API') }
    finally { setCargando(false) }
  }, [consultar])
  useEffect(() => { recargar() }, [recargar])
  return { datos, error, cargando, recargar, setDatos, setError }
}
