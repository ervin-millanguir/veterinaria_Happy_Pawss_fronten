import { useState } from 'react'
import PlantillaAdmin from '../components/templates/PlantillaAdmin'
import useListaRemota from '../context/useListaRemota'
import { useProductos } from '../context/useProductos'
import { listarCategorias, crearCategoria, actualizarCategoria, eliminarCategoria } from '../services/categoriaService'

export default function AdminCategorias() {
  const { datos, cargando, error, setDatos, setError, recargar } = useListaRemota(listarCategorias)
  const { recargar: recargarProductos } = useProductos()
  const [nombre, setNombre] = useState('')
  const [tipo, setTipo] = useState('servicios')
  const [editada, setEditada] = useState(null)
  const [pendiente, setPendiente] = useState(null)
  const [guardando, setGuardando] = useState(false)
  const [mensaje, setMensaje] = useState('')
  function cancelar() { setEditada(null); setNombre(''); setTipo('servicios') }
  async function guardar(event) {
    event.preventDefault()
    if (guardando) return
    if (!nombre.trim() || nombre.trim().length > 100) { setError('Ingresa un nombre de entre 1 y 100 caracteres.'); return }
    setGuardando(true); setError(''); setMensaje('')
    try {
      const categoria = editada ? await actualizarCategoria(editada.id, { nombre: nombre.trim() }) : await crearCategoria({ nombre: nombre.trim(), tipo })
      setDatos(lista => editada ? lista.map(c => c.id === categoria.id ? categoria : c) : [...lista, categoria])
      cancelar(); setMensaje('Categoría guardada. Los elementos asociados mantienen su categoría actualizada.')
      try { await recargarProductos() } catch { setError('Categoría guardada. No fue posible actualizar el catálogo de productos; vuelve a consultarlo.') }
    } catch (e) { setError(e.response?.data?.mensaje || 'No se pudo guardar la categoría.') }
    finally { setGuardando(false) }
  }
  async function eliminar() {
    if (guardando || !pendiente) return
    setGuardando(true); setError(''); setMensaje('')
    try { await eliminarCategoria(pendiente.id); setDatos(lista => lista.filter(c => c.id !== pendiente.id)); if (editada?.id === pendiente.id) cancelar(); setPendiente(null); setMensaje('Categoría eliminada.') }
    catch (e) { const mensajeError = e.response?.data?.mensaje || 'No se pudo eliminar la categoría.'; setPendiente(null); await recargar(); setError(mensajeError) }
    finally { setGuardando(false) }
  }
  return <PlantillaAdmin>
    <h1>Administración de categorías</h1>
    <p>Crea categorías para productos o servicios y asígnalas desde su formulario. El tipo se conserva al editar.</p>
    {cargando && <p role="status">Cargando categorías…</p>}
    {error && <div className="alert alert-danger" role="alert">{error}</div>}
    {mensaje && <div className="alert alert-success" role="status">{mensaje}</div>}
    <form className="card card-body mb-4" onSubmit={guardar}>
      <h2 className="h4">{editada ? 'Editar categoría' : 'Crear categoría'}</h2>
      <div className="row g-3">
        <div className="col-md-8"><label htmlFor="categoria-nombre" className="form-label">Nombre de la categoría</label><input id="categoria-nombre" className="form-control" value={nombre} onChange={e => setNombre(e.target.value)} required maxLength={100} disabled={guardando}/></div>
        <div className="col-md-4"><label htmlFor="categoria-tipo" className="form-label">Tipo</label><select id="categoria-tipo" className="form-select" value={tipo} onChange={e => setTipo(e.target.value)} disabled={guardando || Boolean(editada)}><option value="servicios">Servicios</option><option value="productos">Productos</option></select></div>
      </div>
      <div className="d-flex gap-2 mt-3"><button className="btn btn-success" disabled={guardando || cargando}>{editada ? 'Guardar cambios' : 'Crear categoría'}</button>{editada && <button type="button" className="btn btn-outline-secondary" onClick={cancelar} disabled={guardando}>Cancelar edición</button>}</div>
    </form>
    {pendiente && <div className="alert alert-warning" role="alert">¿Eliminar la categoría «{pendiente.nombre}»? Solo se permite si no tiene elementos asociados.<div className="d-flex gap-2 mt-2"><button type="button" className="btn btn-danger" onClick={eliminar} disabled={guardando}>Confirmar eliminación</button><button type="button" className="btn btn-outline-secondary" onClick={() => setPendiente(null)} disabled={guardando}>Cancelar</button></div></div>}
    <div className="table-responsive"><table className="table align-middle"><thead><tr><th>Nombre</th><th>Tipo</th><th>Elementos asociados</th><th>Acciones</th></tr></thead><tbody>{datos.map(c => <tr key={c.id}><td>{c.nombre}</td><td>{c.tipo === 'productos' ? 'Productos' : 'Servicios'}</td><td>{c.asignados}</td><td><div className="d-flex gap-2"><button type="button" className="btn btn-sm btn-outline-primary" disabled={guardando} onClick={() => { setEditada(c); setNombre(c.nombre); setTipo(c.tipo); setMensaje(''); setError('') }} aria-label={`Editar categoría ${c.nombre}`}>Editar</button><button type="button" className="btn btn-sm btn-outline-danger" disabled={guardando} onClick={() => setPendiente(c)} aria-label={`Eliminar categoría ${c.nombre}`}>Eliminar</button></div></td></tr>)}</tbody></table></div>
    {!cargando && !error && !datos.length && <p>No hay categorías registradas.</p>}
  </PlantillaAdmin>
}
