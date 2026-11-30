import gato from '../../assets/mascotas/gato.webp'
import gatitos from '../../assets/mascotas/gatitos.webp'
import perro from '../../assets/mascotas/perro.webp'
import perroLargo from '../../assets/mascotas/perro-pelo-largo.webp'

const fotos = [
  { src: gato, clase: 'gato' },
  { src: gatitos, clase: 'gatitos' },
  { src: perro, clase: 'perro' },
  { src: perroLargo, clase: 'perro-pelo-largo' },
]

export default function GaleriaMascotas({ variante = 'hero' }) {
  const seleccion = variante === 'acceso' ? fotos : [fotos[0], fotos[2]]
  return <div className={`hp-pets hp-pets-${variante}`} aria-hidden="true">
    {seleccion.map(({ src, clase }, i)=><img key={src} className={`hp-pet-image hp-pet-image-${clase}`} src={src} alt="" decoding="async" loading={i===0?'eager':'lazy'} />)}
  </div>
}
