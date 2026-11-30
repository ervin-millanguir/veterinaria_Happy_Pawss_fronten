import { NavLink, useLocation } from 'react-router-dom'
import Marca from '../atoms/Marca'
import SelectorTema from '../atoms/SelectorTema'
import GaleriaMascotas from '../molecules/GaleriaMascotas'

export default function PlantillaAcceso({ children }) {
  const { pathname } = useLocation()
  return <main className="hp-auth">
    <aside className="hp-auth-story">
      <span className="hp-kicker">♥ Bienestar animal</span>
      <h2>Cuidado integral para tus <em>mejores amigos.</em></h2>
      <p>Agenda citas, consulta fichas clínicas y mantén al día el cuidado de tus mascotas.</p>
      <GaleriaMascotas variante="acceso" />
      <div className="hp-auth-features"><span>✓ Citas veterinarias</span><span>✓ Historial clínico</span><span>✓ Avisos de vacunación</span></div>
    </aside>
    <section className="hp-auth-panel">
      <Marca />
      <SelectorTema />
      <nav className="hp-auth-tabs" aria-label="Acceso a la cuenta">
        <NavLink to="/login" end aria-current={pathname==='/'?'page':undefined} className={({isActive})=>isActive||pathname==='/'?'active':undefined}>Iniciar sesión</NavLink><NavLink to="/registro" end>Registrarse</NavLink>
      </nav>
      {children}
    </section>
  </main>
}
