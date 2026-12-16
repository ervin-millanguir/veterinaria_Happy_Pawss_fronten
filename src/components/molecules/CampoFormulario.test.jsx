import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import CampoFormulario from './CampoFormulario'

describe('CampoFormulario', () => {
  it('conecta la etiqueta, el valor y el mensaje de error', () => {
    render(
      <CampoFormulario
        id="nombre"
        etiqueta="Nombre"
        valor=""
        onChange={vi.fn()}
        error="Completa este campo."
      />,
    )

    const campo = screen.getByLabelText('Nombre')
    expect(campo).toHaveAttribute('name', 'nombre')
    expect(campo).toHaveClass('is-invalid')
    expect(screen.getByText('Completa este campo.')).toBeInTheDocument()
  })

  it('permite mostrar y volver a ocultar la contraseña', () => {
    render(
      <CampoFormulario
        id="contrasena"
        etiqueta="Contraseña"
        tipo="password"
        valor="clave-ficticia"
        onChange={vi.fn()}
        mostrarControlContrasena
      />,
    )

    const campo = screen.getByLabelText('Contraseña')
    expect(campo).toHaveAttribute('type', 'password')

    fireEvent.click(screen.getByRole('button', { name: 'Mostrar contraseña' }))
    expect(campo).toHaveAttribute('type', 'text')
    expect(campo).toHaveValue('clave-ficticia')

    fireEvent.click(screen.getByRole('button', { name: 'Ocultar contraseña' }))
    expect(campo).toHaveAttribute('type', 'password')
  })

  it('mantiene visible el error de validación en el grupo de contraseña', () => {
    render(
      <CampoFormulario
        id="contrasena"
        etiqueta="Contraseña"
        tipo="password"
        valor=""
        onChange={vi.fn()}
        error="La contraseña es obligatoria."
        mostrarControlContrasena
      />,
    )

    expect(screen.getByText('La contraseña es obligatoria.')).toHaveClass('d-block')
  })
})
