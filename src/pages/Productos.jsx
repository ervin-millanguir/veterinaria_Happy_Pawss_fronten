import { useState } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import FormularioProducto from '../components/organisms/FormularioProducto'
import ListaProductos from '../components/organisms/ListaProductos'
import { useProductos } from '../context/useProductos'

export default function Productos({ modoAdministracion = false }) {
  const { productos, crear, actualizar, eliminar, cargando, error } = useProductos()
  const [searchParams, setSearchParams] = useSearchParams()
  const { nombre, texto } = useParams()
  const [productoEditado, setProductoEditado] = useState(null)
  const [confirmacion, setConfirmacion] = useState(null)
  const [errorAccion, setErrorAccion] = useState('')
  const [guardando, setGuardando] = useState(false)
  const textoBuscado = texto || searchParams.get('buscar') || ''
  const categoriaSeleccionada = nombre || searchParams.get('categoria') || ''

  const categorias = [
    ...new Set(productos.map((producto) => producto.categoria).filter(Boolean)),
  ].sort((a, b) => a.localeCompare(b, 'es'))

  const productosFiltrados = productos.filter((producto) => {
    const texto = textoBuscado.toLocaleLowerCase('es')
    const coincideTexto =
      !texto ||
      [producto.nombre, producto.principioActivo, producto.especie]
        .filter(Boolean)
        .some((valor) => valor.toLocaleLowerCase('es').includes(texto))
    const coincideCategoria =
      !categoriaSeleccionada || producto.categoria === categoriaSeleccionada

    return coincideTexto && coincideCategoria
  })

  function cambiarFiltro(nombre, valor) {
    const nuevosParametros = new URLSearchParams(searchParams)

    if (valor) {
      nuevosParametros.set(nombre, valor)
    } else {
      nuevosParametros.delete(nombre)
    }

    setSearchParams(nuevosParametros)
  }

  function solicitarGuardar(datos) {
    setConfirmacion({
      tipo: productoEditado ? 'editar' : 'agregar',
      datos,
      id: productoEditado?.id,
    })
  }


  function cancelarAccion() {
    setConfirmacion(null)
  }

  function eliminarProducto(id) {
    const producto = productos.find((item) => item.id === id)
    setConfirmacion({
      tipo: 'eliminar',
      productoNombre: producto?.nombre ?? 'este producto',
      id,
    })
  }

  function mensajeConfirmacion() {
    if (confirmacion.tipo === 'eliminar') {
      return `¿Deseas eliminar el artículo "${confirmacion.productoNombre}"?`
    }

    if (confirmacion.tipo === 'editar') {
      return '¿Deseas guardar los cambios de este artículo?'
    }

    return '¿Deseas agregar este artículo al catálogo?'
  }

  async function confirmar() {
    if (guardando) return
    setGuardando(true); setErrorAccion('')
    try {
      if (confirmacion.tipo === 'eliminar') await eliminar(confirmacion.id)
      else if (confirmacion.tipo === 'editar') { await actualizar(confirmacion.id, confirmacion.datos); setProductoEditado(null) }
      else await crear(confirmacion.datos)
      setConfirmacion(null)
    } catch (e) { setErrorAccion(e.response?.data?.mensaje || 'No se pudo guardar el cambio') }
    finally { setGuardando(false) }
  }

  function cancelarEdicion() {
    setProductoEditado(null)
    setConfirmacion(null)
  }

  return (
    <section className="container py-5">
      <h1 className="mb-2">
        {modoAdministracion ? 'Panel de administración' : 'Productos para mascotas'}
      </h1>
      <p className="text-muted mb-4">
        {modoAdministracion
          ? 'Administra el catálogo: crea, edita y elimina productos.'
          : 'Busca por nombre, principio activo, especie o categoría.'}
      </p>

      {cargando && <p role="status">Cargando datos...</p>}
      {error && <div className="alert alert-danger" role="alert">{error}</div>}
      {errorAccion && <div className="alert alert-danger" role="alert">{errorAccion}</div>}
      {modoAdministracion && (
        <>
          <FormularioProducto
            key={productoEditado?.id ?? 'nuevo'}
            productoEditado={productoEditado}
            onSolicitarGuardar={solicitarGuardar}
            onCancelar={cancelarEdicion}
          />
          {confirmacion && (
            <div
              className="alert alert-warning d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3"
              role="alert"
            >
              <strong>{mensajeConfirmacion()}</strong>
              <div className="d-flex gap-2">
                <button
                  type="button"
                  className="btn btn-success"
                  onClick={confirmar} disabled={guardando}
                >
                  Sí, confirmar
                </button>
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  onClick={cancelarAccion}
                >
                  Cancelar
                </button>
              </div>
            </div>
          )}
        </>
      )}
      <div className="card card-body mb-4">
        <h2 className="h5">Buscar y filtrar catálogo</h2>
        <div className="row g-3 align-items-end">
          <div className="col-12 col-md-7">
            <label className="form-label" htmlFor="buscar-producto">
              Buscar producto
            </label>
            <input
              id="buscar-producto"
              type="search"
              className="form-control"
              placeholder="Ej.: alimento, vacuna o perro"
              value={textoBuscado}
              onChange={(event) => {
                cambiarFiltro('buscar', event.target.value)
              }}
            />
          </div>
          <div className="col-12 col-md-5">
            <label className="form-label" htmlFor="filtro-categoria-producto">
              Categoría
            </label>
            <select
              id="filtro-categoria-producto"
              className="form-select"
              value={categoriaSeleccionada}
              onChange={(event) =>
                cambiarFiltro('categoria', event.target.value)
              }
            >
              <option value="">Todas las categorías</option>
              {categorias.map((categoria) => (
                <option key={categoria} value={categoria}>
                  {categoria}
                </option>
              ))}
            </select>
          </div>
        </div>
        {(textoBuscado || categoriaSeleccionada) && (
          <button
            type="button"
            className="btn btn-link align-self-start px-0 mt-2"
            onClick={() => setSearchParams({})}
          >
            Limpiar filtros
          </button>
        )}
      </div>
      {!cargando && !error && <ListaProductos
        productos={productosFiltrados}
        onEditar={modoAdministracion ? setProductoEditado : undefined}
        onEliminar={modoAdministracion ? eliminarProducto : undefined}
      />}
    </section>
  )
}