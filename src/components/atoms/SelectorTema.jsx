import { useTema } from '../../context/TemaProvider'
export default function SelectorTema({ compacto = false }) {
  const { tema, setTema } = useTema()
  return <div className={`hp-theme ${compacto ? 'hp-theme-compact' : ''}`} role="group" aria-label="Tema visual">
    {!compacto && <span className="hp-theme-label">Elige cómo ver Happy Paws</span>}
    <div className="hp-theme-options">
      {[['light','☀','Modo claro'],['dark','☾','Modo oscuro']].map(([valor,icono,label]) => <button key={valor} type="button" className="hp-theme-option" aria-pressed={tema===valor} onClick={()=>setTema(valor)}><span aria-hidden="true">{icono}</span> {label}</button>)}
    </div>
  </div>
}
