import useListaRemota from '../../context/useListaRemota'
import { listarCategorias } from '../../services/categoriaService'

export default function SelectorCategoria({ tipo, id, value, onChange, disabled = false }) {
  const { datos, cargando, error, recargar } = useListaRemota(listarCategorias)
  const categorias = datos.filter(c => c.tipo === tipo)
  return <>
    <label className="form-label" htmlFor={id}>Categoría</label>
    <select id={id} name="categoriaId" className="form-select" value={value ?? ''} onChange={onChange} required disabled={disabled || cargando || Boolean(error)} aria-describedby={`${id}-estado`}>
      <option value="">Selecciona una categoría</option>
      {categorias.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}
    </select>
    <div id={`${id}-estado`}>
      {cargando && <small role="status">Cargando categorías…</small>}
      {error && <div className="text-danger" role="alert">{error} <button className="btn btn-sm btn-outline-secondary" type="button" onClick={recargar}>Reintentar</button></div>}
      {!cargando && !error && !categorias.length && <small>Crea primero una categoría de {tipo} desde Administración → Categorías.</small>}
    </div>
  </>
}
