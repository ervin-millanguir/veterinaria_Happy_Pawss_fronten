import { Link } from 'react-router-dom'
import GaleriaMascotas from '../components/molecules/GaleriaMascotas'
export default function Nosotros() {
  return <section className="hp-public-page"><header className="hp-hero"><div><span className="hp-kicker">Bienestar animal, información cercana</span><h1>Somos Happy Paws</h1><p>Un espacio para conocer servicios veterinarios, organizar citas y mantener a mano el historial de tus mascotas.</p><Link className="btn btn-success" to="/servicios">Explorar nuestros servicios</Link></div><GaleriaMascotas /></header>
    <div className="row g-4 mt-2">{[
      ['Para dueños', 'Registra a tus mascotas, solicita atención y consulta el estado de tus citas, su historial y los avisos de vacunación.'],
      ['Para recepción', 'Una agenda compartida permite revisar solicitudes, confirmar horarios y reagendar, manteniendo informado al dueño.'],
      ['Para la clínica', 'El personal autorizado registra la atención. Cada dueño consulta únicamente la información de sus mascotas.'],
    ].map(([title, description]) => <article className="col-md-4" key={title}><div className="card card-body p-4 h-100"><h2 className="h4">{title}</h2><p className="mb-0">{description}</p></div></article>)}</div>
    <div className="card card-body p-4 mt-4"><h2 className="h4">Sobre este proyecto</h2><p>Happy Paws es un proyecto académico de Desarrollo Fullstack II, Duoc UC, desarrollado por Camilo Alegría Vargas y Ervin Benjamín Millanguir Ojeda. El mapa utiliza una referencia en Rancagua mientras se confirma una dirección de atención.</p><Link to="/contacto">Hablar con nosotros</Link></div>
  </section>
}
