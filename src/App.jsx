import { Link, Navigate, Route, Routes } from 'react-router-dom'

import PlantillaPublica from './components/templates/PlantillaPublica'
import RutaProtegida from './components/organisms/RutaProtegida'

import Registro from './pages/Registro'
import Login from './pages/Login'
import Inicio from './pages/Inicio'
import Servicios from './pages/Servicios'
import Productos from './pages/Productos'
import Categorias from './pages/Categorias'
import DetalleServicio from './pages/DetalleServicio'
import DetalleProducto from './pages/DetalleProducto'

import SolicitarCita from './pages/SolicitarCita'
import CitaResultado from './pages/CitaResultado'
import MisCitas from './pages/MisCitas'
import AdminServicios from './pages/AdminServicios'
import AdminCitas from './pages/AdminCitas'
import AdminDashboard from './pages/AdminDashboard'
import PlantillaAdmin from './components/templates/PlantillaAdmin'
import AdminUsuarios from './pages/AdminUsuarios'
import MiCuenta from './pages/MiCuenta'
import Clinica from './pages/Clinica'
import Ubicacion from './pages/Ubicacion'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/registro" element={<Registro />} />
      <Route path="/login" element={<Login />} />

      <Route
        path="/inicio"
        element={
          <RutaProtegida>
            <PlantillaPublica>
              <Inicio />
            </PlantillaPublica>
          </RutaProtegida>
        }
      />

      <Route
        path="/servicios"
        element={
          <RutaProtegida>
            <PlantillaPublica>
              <Servicios />
            </PlantillaPublica>
          </RutaProtegida>
        }
      />

      <Route
        path="/servicios/:id"
        element={
          <RutaProtegida>
            <PlantillaPublica>
              <DetalleServicio />
            </PlantillaPublica>
          </RutaProtegida>
        }
      />

      <Route
        path="/categorias"
        element={
          <RutaProtegida>
            <PlantillaPublica>
              <Categorias />
            </PlantillaPublica>
          </RutaProtegida>
        }
      />

      <Route
        path="/productos"
        element={
          <RutaProtegida>
            <PlantillaPublica>
              <Productos />
            </PlantillaPublica>
          </RutaProtegida>
        }
      />

      <Route
        path="/productos/:id"
        element={
          <RutaProtegida>
            <PlantillaPublica>
              <DetalleProducto />
            </PlantillaPublica>
          </RutaProtegida>
        }
      />

      <Route
        path="/categoria/:nombre"
        element={
          <RutaProtegida>
            <PlantillaPublica>
              <Productos />
            </PlantillaPublica>
          </RutaProtegida>
        }
      />

      <Route
        path="/buscar/:texto"
        element={
          <RutaProtegida>
            <PlantillaPublica>
              <Productos />
            </PlantillaPublica>
          </RutaProtegida>
        }
      />

      <Route
        path="/cita"
        element={<Navigate to="/solicitar-cita" replace />}
      />

      <Route
        path="/solicitar-cita"
        element={
          <RutaProtegida rolesPermitidos={['dueno_mascota']}>
            <PlantillaPublica>
              <SolicitarCita />
            </PlantillaPublica>
          </RutaProtegida>
        }
      />

      <Route
        path="/cita-resultado"
        element={
          <RutaProtegida rolesPermitidos={['dueno_mascota']}>
            <PlantillaPublica>
              <CitaResultado />
            </PlantillaPublica>
          </RutaProtegida>
        }
      />

      <Route
        path="/mis-citas"
        element={
          <RutaProtegida rolesPermitidos={['dueno_mascota']}>
            <PlantillaPublica>
              <MisCitas />
            </PlantillaPublica>
          </RutaProtegida>
        }
      />

      <Route path="/clinica" element={<RutaProtegida><PlantillaPublica><Clinica /></PlantillaPublica></RutaProtegida>} />
      <Route path="/ubicacion" element={<RutaProtegida><PlantillaPublica><Ubicacion /></PlantillaPublica></RutaProtegida>} />
      <Route path="/mi-cuenta" element={<RutaProtegida><PlantillaPublica><MiCuenta /></PlantillaPublica></RutaProtegida>} />
      <Route path="/admin/usuarios" element={<RutaProtegida rolesPermitidos={['administrador']}><AdminUsuarios /></RutaProtegida>} />

      <Route
        path="/admin"
        element={
          <RutaProtegida rolesPermitidos={['administrador']}>
            <AdminDashboard />
          </RutaProtegida>
        }
      />

      <Route
        path="/admin/servicios"
        element={
          <RutaProtegida rolesPermitidos={['administrador']}>
            <AdminServicios />
          </RutaProtegida>
        }
      />

      <Route
        path="/admin/productos"
        element={
          <RutaProtegida rolesPermitidos={['administrador']}>
            <PlantillaAdmin>
              <Productos modoAdministracion />
            </PlantillaAdmin>
          </RutaProtegida>
        }
      />

      <Route
        path="/admin/citas"
        element={
          <RutaProtegida rolesPermitidos={['administrador','recepcionista']}>
            <AdminCitas />
          </RutaProtegida>
        }
      />

      <Route
        path="*"
        element={
          <main className="container py-5 text-center">
            <h1>Página no encontrada</h1>
            <Link to="/inicio" className="btn btn-success mt-3">
              Volver al inicio
            </Link>
          </main>
        }
      />
    </Routes>
  )
}
