import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { listarMascotas, listarAvisos, listarConsultas, guardarMascota, registrarConsulta, consultarReporte } from '../services/clinicaService'
import { listarUsuarios } from '../services/authService'
import { listarCitas } from '../services/citaService'
import GaleriaMascotas from '../components/molecules/GaleriaMascotas'
import useAuth from '../context/useAuth'
import { normalizarRol } from '../utils/roles'
const petBlank = { duenoId: '', nombre: '', especie: 'Perro', raza: '' }
const visitBlank = { fecha: '', diagnostico: '', medicamentos: '', vacuna: '', proximaVacuna: '' }
const message = e => e.response?.data?.mensaje || 'No fue posible completar la operación.'
export default function Clinica() {
  const { usuario } = useAuth()
  const role = normalizarRol(usuario?.rol)
  return <ContenidoClinico key={`${usuario?.id ?? "sin-id"}:${role}`} role={role} />
}

function ContenidoClinico({ role }) {
  const staff = ['administrador', 'recepcionista'].includes(role)
  const [pets,setPets]=useState([]), [owners,setOwners]=useState([]), [selected,setSelected]=useState(null)
  const [history,setHistory]=useState([]), [alerts,setAlerts]=useState([]), [pet,setPet]=useState(petBlank), [visit,setVisit]=useState(visitBlank)
  const [editing,setEditing]=useState(null), [error,setError]=useState(''), [notice,setNotice]=useState(''), [busy,setBusy]=useState(false)
  const [range,setRange]=useState({desde:'',hasta:''}),[report,setReport]=useState(null)
  const [loading,setLoading]=useState(true), [historyLoading,setHistoryLoading]=useState(false), [historyError,setHistoryError]=useState('')
  async function refresh(){const [p,a]=await Promise.all([listarMascotas(),listarAvisos()]);setPets(p);setAlerts(a)}
  useEffect(()=>{
    let active=true
    setLoading(true)
    Promise.all([listarMascotas(),listarAvisos()]).then(([p,a])=>{if(active){setPets(p);setAlerts(a)}}).catch(e=>{if(active)setError(message(e))}).finally(()=>{if(active)setLoading(false)})
    if(staff){(role==='administrador'?listarUsuarios():listarCitas()).then(datos=>{
      if(!active)return
      const values=role==='administrador'?datos.filter(u=>u.activo&&normalizarRol(u.rol)==='dueno_mascota').map(u=>({id:u.id,label:`${u.nombre} ${u.apellido} · ID ${u.id}`})):datos.map(c=>({id:c.usuarioId,label:`Dueño ID ${c.usuarioId} · cita de ${c.nombreMascota}`}))
      setOwners([...new Map(values.map(u=>[u.id,u])).values()])
    }).catch(e=>{if(active)setError(message(e))})}
    return()=>{active=false}
  },[staff,role])
  useEffect(()=>{
    let active=true
    if(selected){setHistoryLoading(true);setHistoryError('');listarConsultas(selected.id).then(datos=>{if(active)setHistory(datos)}).catch(e=>{if(active)setHistoryError(message(e))}).finally(()=>{if(active)setHistoryLoading(false)})}
    return()=>{active=false}
  },[selected?.id])
  async function action(fn){setBusy(true);setError('');setNotice('');try{await fn()}catch(e){setError(message(e))}finally{setBusy(false)}}
  function savePet(e){e.preventDefault();if(busy)return;action(async()=>{const body={...pet,duenoId:Number(pet.duenoId)};const r=await guardarMascota(body,editing);if(selected?.id===r.id)setSelected(r);setEditing(null);setPet(petBlank);await refresh();setNotice('Ficha guardada.')})}
  function saveVisit(e){e.preventDefault();if(busy||historyLoading)return;action(async()=>{await registrarConsulta(selected.id,visit);setVisit(visitBlank);setHistory(await listarConsultas(selected.id));setHistoryError('');await refresh();setNotice('Consulta registrada.')})}
  function edit(p){setPet({...p,duenoId:String(p.duenoId)});setEditing(p.id)}
  const field=(label,key,type='text',max)=> <label className="form-label w-100">{label}<input className="form-control" type={type} maxLength={max} required={['nombre','fecha','diagnostico'].includes(key)} value={pet[key]??''} onChange={e=>setPet({...pet,[key]:e.target.value})}/></label>
  return <div className="hp-clinic"><section className="hp-hero hp-hero-clinic"><div><span className="hp-kicker">Salud de las mascotas</span><h1>Fichas clínicas</h1><p>Historial de mascotas, consultas y vacunación.</p></div><GaleriaMascotas /></section>
    {!staff&&<p><Link className="btn btn-success" to="/mis-mascotas">Registrar y consultar mis mascotas</Link></p>}
    {error&&<div role="alert" className="alert alert-danger">{error}</div>}{notice&&<div role="status" className="alert alert-success">{notice}</div>}
    <div className="hp-clinic-grid"><div className="hp-clinic-main">
    {staff&&<form className="card p-4 mb-4" onSubmit={savePet}><h2 className="h5">{editing?'Editar ficha':'Registrar mascota'}</h2>
      {!editing&&<label className="form-label">Dueño<select className="form-select" required value={pet.duenoId} onChange={e=>setPet({...pet,duenoId:e.target.value})}><option value="">Seleccionar dueño</option>{owners.map(o=><option key={o.id} value={o.id}>{o.label}</option>)}</select></label>}
      <div className="row"><div className="col-md-4">{field('Nombre','nombre','text',100)}</div><div className="col-md-4"><label className="form-label w-100">Especie<select className="form-select" value={pet.especie} onChange={e=>setPet({...pet,especie:e.target.value})}>{['Perro','Gato','Ave','Conejo','Otro'].map(s=><option key={s}>{s}</option>)}</select></label></div><div className="col-md-4">{field('Raza (opcional)','raza','text',100)}</div></div><div><button disabled={busy} className="btn btn-success">Guardar ficha</button>{editing&&<button type="button" className="btn btn-outline-secondary ms-2" onClick={()=>{setEditing(null);setPet(petBlank)}}>Cancelar</button>}</div></form>}
    <section className="mb-4"><h2 className="h5">{staff?'Mascotas registradas':'Mis mascotas'}</h2>{loading?<p role="status">Cargando fichas…</p>:!error&&pets.length===0&&<p>No hay fichas registradas.</p>}<div className="row g-3">{pets.map(p=><div className="col-md-6 col-lg-4" key={p.id}><div className={`card hp-pet-card p-4 h-100 ${selected?.id===p.id?'hp-pet-selected':''}`}><span className="hp-pet-icon" aria-hidden="true">{p.especie==='Gato'?'🐱':p.especie==='Perro'?'🐶':'🐾'}</span><h3 className="h5">{p.nombre}</h3><p>{p.especie} {p.raza}{staff&&` · dueño ID ${p.duenoId}`}</p><div className="d-flex flex-wrap gap-2"><button className="btn btn-outline-success" disabled={busy} onClick={()=>{if(selected?.id!==p.id){setHistory([]);setHistoryError('');setHistoryLoading(true)}setSelected(p);setVisit(visitBlank)}}>Ver historial</button>{staff&&<button className="btn btn-outline-secondary" onClick={()=>edit(p)}>Editar</button>}</div></div></div>)}</div></section>
    {selected&&<section className="card p-4 mb-4"><div className="hp-clinic-profile"><span className="hp-pet-icon" aria-hidden="true">🐾</span><div><h2 className="h4">Historial de {selected.nombre}</h2><p className="mb-0">{selected.especie} · {selected.raza || 'Raza no registrada'} · Ficha #{selected.id}</p></div></div>{historyLoading?<p role="status">Cargando historial…</p>:historyError?<p role="alert">{historyError}</p>:history.length===0?<p>Sin consultas registradas.</p>:null}{!historyLoading&&!historyError&&history.map(v=><article className="hp-timeline-item" key={v.id}><h3 className="h6">Consulta del {v.fecha}</h3><p><strong>Diagnóstico:</strong> {v.diagnostico}</p><p><strong>Medicamentos:</strong> {v.medicamentos||'No registrados'}</p><p className="mb-0"><strong>Vacuna:</strong> {v.vacuna||'No registrada'} {v.proximaVacuna&&`· Próxima: ${v.proximaVacuna}`}</p></article>)}
      {staff&&<form className="hp-visit-form" onSubmit={saveVisit}><h3 className="h6 mt-3">Registrar consulta</h3>{[['fecha','Fecha','date',10],['diagnostico','Diagnóstico','text',2000],['medicamentos','Medicamentos','text',2000],['vacuna','Vacuna','text',200],['proximaVacuna','Próxima vacuna','date',10]].map(([k,label,type,max])=><label className="form-label d-block" key={k}>{label}<input className="form-control" type={type} maxLength={max} required={['fecha','diagnostico'].includes(k)} value={visit[k]} onChange={e=>setVisit({...visit,[k]:e.target.value})}/></label>)}<button className="btn btn-success" disabled={busy||historyLoading}>Registrar consulta</button></form>}</section>}
    </div><aside className="hp-clinic-aside">
    <section className="card p-4"><h2 className="h5">Avisos de vacunación</h2>{loading?<p role="status">Cargando avisos…</p>:error&&!alerts.length?<p>Consulta no disponible o sin avisos cargados.</p>:alerts.length===0?<p className="mb-0">No hay avisos pendientes.</p>:<div>{alerts.map((a,i)=><div className="hp-list-item" key={`${a.mascotaId}-${a.vacuna}-${i}`}><strong>{a.nombre} · {a.vacuna}</strong><span className="badge text-bg-warning">Próxima: {a.proximaVacuna}</span></div>)}</div>}</section>
    {role==='administrador'&&<form className="card p-4" onSubmit={e=>{e.preventDefault();action(async()=>setReport(await consultarReporte(range)))}}><h2 className="h5">Reporte de atenciones</h2><div className="row">{['desde','hasta'].map(k=><label className="col-md-6 form-label" key={k}>{k}<input type="date" className="form-control" required value={range[k]} onChange={e=>setRange({...range,[k]:e.target.value})}/></label>)}</div><div><button disabled={busy} className="btn btn-outline-success">Consultar</button></div>{report&&<div className="mt-3"><strong>Total: {report.reduce((s,r)=>s+Number(r.atenciones),0)}</strong>{report.map(r=><p key={r.fecha}>{r.fecha}: {r.atenciones} atenciones</p>)}</div>}</form>}
    </aside></div>
  </div>
}
