import { createContext, useContext, useEffect, useState } from 'react'

const TemaContext = createContext(null)
const CLAVE = 'happyPawsTema'

function leerTema() {
  try { return localStorage.getItem(CLAVE) === 'dark' ? 'dark' : 'light' }
  catch { return 'light' }
}

export default function TemaProvider({ children }) {
  const [tema, setTema] = useState(leerTema)
  useEffect(() => {
    document.documentElement.dataset.bsTheme = tema
    try { localStorage.setItem(CLAVE, tema) } catch { /* El tema sigue disponible en memoria. */ }
  }, [tema])
  return <TemaContext.Provider value={{ tema, setTema }}>{children}</TemaContext.Provider>
}

export function useTema() {
  const contexto = useContext(TemaContext)
  if (!contexto) throw new Error('useTema requiere TemaProvider')
  return contexto
}
