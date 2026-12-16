
import { useState } from 'react'
import SelectorCategoria from '../molecules/SelectorCategoria'

const inicial = {
  codigo: '',
  categoriaId: '',
  nombre: '',
  especie: '',
  duracion: '',
  precio: '',
  observaciones: '',
}

function datosDesdeServicio(servicio) {
  return servicio
    ? {
        ...inicial,
        ...servicio,
        precio: String(servicio.precio ?? ''),
      }
    : inicial
}

export default function FormularioServicio({
  servicioEditado,
  onGuardar,
  onCancelar,
  guardando = false,
}) {
  const [datos, setDatos] = useState(() => datosDesdeServicio(servicioEditado))

  function cambiar(event) {
    setDatos({ ...datos, [event.target.name]: event.target.value })
  }

  async function enviar(event) {
    event.preventDefault()

    const ok = await onGuardar({
      ...datos,
      precio: Number(datos.precio),
      categoriaId: Number(datos.categoriaId),
    })

    if (ok && !servicioEditado) setDatos(inicial)
  }

  return (
    <form className="card card-body shadow-sm mb-4" onSubmit={enviar}>
      <h2 className="h4">
        {servicioEditado ? 'Editar servicio' : 'Agregar servicio'}
      </h2>

      <div className="row g-3">
        <div className="col-md-4">
          <label className="form-label" htmlFor="codigo">Código</label>
          <input
            id="codigo"
            name="codigo"
            className="form-control"
            value={datos.codigo}
            onChange={cambiar}
            required
          />
        </div>

        <div className="col-md-4">
          <SelectorCategoria tipo="servicios" id="categoria" value={datos.categoriaId} onChange={cambiar} disabled={guardando} />
        </div>

        <div className="col-md-4">
          <label className="form-label" htmlFor="nombre">Nombre del servicio</label>
          <input
            id="nombre"
            name="nombre"
            className="form-control"
            value={datos.nombre}
            onChange={cambiar}
            required
          />
        </div>

        <div className="col-md-4">
          <label className="form-label" htmlFor="especie">Especie</label>
          <input
            id="especie"
            name="especie"
            className="form-control"
            value={datos.especie}
            onChange={cambiar}
            required
          />
        </div>

        <div className="col-md-4">
          <label className="form-label" htmlFor="duracion">Duración</label>
          <input
            id="duracion"
            name="duracion"
            className="form-control"
            value={datos.duracion}
            onChange={cambiar}
            placeholder="Ej.: 30 min"
            required
          />
        </div>

        <div className="col-md-4">
          <label className="form-label" htmlFor="precio">Precio (CLP)</label>
          <input
            id="precio"
            name="precio"
            type="number"
            min="0"
            className="form-control"
            value={datos.precio}
            onChange={cambiar}
            required
          />
        </div>

        <div className="col-12">
          <label className="form-label" htmlFor="observaciones">Observaciones</label>
          <textarea
            id="observaciones"
            name="observaciones"
            className="form-control"
            rows="2"
            value={datos.observaciones}
            onChange={cambiar}
          />
        </div>
      </div>

      <div className="d-flex gap-2 mt-3">
        <button className="btn btn-success" type="submit" disabled={guardando}>
          {servicioEditado ? 'Guardar cambios' : 'Crear servicio'}
        </button>
        {servicioEditado && (
          <button
            className="btn btn-outline-secondary"
            type="button"
            onClick={onCancelar}
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  )
}
