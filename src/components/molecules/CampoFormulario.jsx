import { useState } from 'react'
import CampoTexto from '../atoms/CampoTexto'

export default function CampoFormulario({
  id,
  etiqueta,
  tipo = 'text',
  valor,
  onChange,
  placeholder = '',
  error = '',
  mostrarControlContrasena = false,
}) {
  const [contrasenaVisible, setContrasenaVisible] = useState(false)
  const mostrarControl = tipo === 'password' && mostrarControlContrasena
  const etiquetaControl = etiqueta.toLowerCase().startsWith('confirmar ')
    ? `confirmación de ${etiqueta.slice('confirmar '.length).toLowerCase()}`
    : etiqueta.toLowerCase()

  return (
    <div className="mb-3">
      <label htmlFor={id} className="form-label">
        {etiqueta}
      </label>

      {mostrarControl ? (
        <div className="input-group">
          <CampoTexto
            id={id}
            name={id}
            tipo={contrasenaVisible ? 'text' : tipo}
            valor={valor}
            onChange={onChange}
            placeholder={placeholder}
            requerido
            error={error}
          />
          <button
            type="button"
            className="btn btn-outline-success"
            aria-label={`${contrasenaVisible ? 'Ocultar' : 'Mostrar'} ${etiquetaControl}`}
            aria-controls={id}
            aria-pressed={contrasenaVisible}
            onClick={() => setContrasenaVisible((visible) => !visible)}
          >
            {contrasenaVisible ? 'Ocultar' : 'Mostrar'}
          </button>
        </div>
      ) : (
        <CampoTexto
          id={id}
          name={id}
          tipo={tipo}
          valor={valor}
          onChange={onChange}
          placeholder={placeholder}
          requerido
          error={error}
        />
      )}

      {error && (
        <div
          id={`${id}-error`}
          className={`invalid-feedback${mostrarControl ? ' d-block' : ''}`}
        >
          {error}
        </div>
      )}
    </div>
  )
}