import { Link, useParams } from 'react-router-dom'
import { articulos } from '../data/articulos'
export function Blog() {
  return <section className="hp-public-page"><header className="hp-hero"><div><span className="hp-kicker">Conoce tu plataforma</span><h1>Blog Happy Paws</h1><p>Ideas para organizar tus visitas y encontrar la información de tus mascotas.</p></div></header><div className="row g-4 mt-2">{articulos.map(a => <article className="col-md-6" key={a.slug}><div className="card card-body p-4 h-100"><h2 className="h3">{a.titulo}</h2><p>{a.resumen}</p><Link className="btn btn-outline-success align-self-start mt-auto" to={`/blog/${a.slug}`}>Leer: {a.titulo}</Link></div></article>)}</div></section>
}
export function DetalleArticulo() {
  const { slug } = useParams()
  const articulo = articulos.find(a => a.slug === slug)
  if (!articulo) return <section className="py-4"><h1>Artículo no encontrado</h1><Link to="/blog">Volver al blog</Link></section>
  return <article className="hp-public-page hp-article"><nav aria-label="Ruta de navegación"><Link to="/blog">Blog Happy Paws</Link></nav><header className="my-4"><h1>{articulo.titulo}</h1><p className="lead">{articulo.resumen}</p></header>{articulo.bloques.map(([title, text]) => <section className="mb-4" key={title}><h2 className="h4">{title}</h2><p>{text}</p></section>)}<Link className="btn btn-success" to="/servicios">Explorar servicios</Link></article>
}
