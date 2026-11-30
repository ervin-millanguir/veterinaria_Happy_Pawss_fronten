import { fireEvent, screen, within } from '@testing-library/react'

// Page Object: concentra las consultas e interacciones del acceso.
export default class AccesoPage {
  selectorTema() { return screen.getByRole('group', {name:'Tema visual'}) }
  opcionTema(nombre) { return within(this.selectorTema()).getByRole('button', {name:nombre}) }
  elegirTema(nombre) { fireEvent.click(this.opcionTema(nombre)) }
  completarCredenciales(correo, contrasena) {
    fireEvent.change(screen.getByLabelText('Correo electrónico'), {target:{value:correo}})
    fireEvent.change(screen.getByLabelText('Contraseña'), {target:{value:contrasena}})
  }
  ingresar() { fireEvent.click(screen.getByRole('button', {name:'Ingresar'})) }
}
