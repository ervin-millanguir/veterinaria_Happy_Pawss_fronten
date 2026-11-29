import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import marker from 'leaflet/dist/images/marker-icon.png'
import shadow from 'leaflet/dist/images/marker-shadow.png'
const rawLat=Number(import.meta.env.VITE_CLINIC_LAT), rawLng=Number(import.meta.env.VITE_CLINIC_LNG)
const configured=Boolean(import.meta.env.VITE_CLINIC_ADDRESS && import.meta.env.VITE_CLINIC_LAT && import.meta.env.VITE_CLINIC_LNG && Number.isFinite(rawLat) && Number.isFinite(rawLng) && Math.abs(rawLat)<=90 && Math.abs(rawLng)<=180)
const lat=configured?Number(import.meta.env.VITE_CLINIC_LAT):-34.1708
const lng=configured?Number(import.meta.env.VITE_CLINIC_LNG):-70.7444
const address=configured?import.meta.env.VITE_CLINIC_ADDRESS:'Rancagua, Región de O’Higgins (referencia académica; dirección exacta no informada)'
export default function Ubicacion(){
  const ref=useRef(null)
  useEffect(()=>{const map=L.map(ref.current).setView([lat,lng],14);L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; OpenStreetMap contributors'}).addTo(map);const icon=L.icon({iconUrl:marker,shadowUrl:shadow,iconSize:[25,41],iconAnchor:[12,41],shadowSize:[41,41]});L.marker([lat,lng],{icon}).addTo(map).bindTooltip(configured?'Happy Paws':'Referencia: Rancagua');return()=>map.remove()},[])
  return <main className="container py-4"><h1 className="h2">Ubicación de la clínica</h1><p>{address}</p>{!configured&&<p className="alert alert-warning">El caso académico no proporciona una dirección exacta. Este mapa muestra una referencia de la ciudad, no una sede real confirmada.</p>}<div ref={ref} aria-label="Mapa interactivo de ubicación" style={{height:360,width:'100%',zIndex:0}}/><a className="btn btn-success mt-3" href={`https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`} target="_blank" rel="noreferrer">{configured?'Cómo llegar':'Indicaciones a la referencia'}</a></main>
}
