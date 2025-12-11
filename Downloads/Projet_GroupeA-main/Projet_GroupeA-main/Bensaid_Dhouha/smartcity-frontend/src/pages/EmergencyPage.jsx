import React, { useEffect, useState } from 'react'
import Card from '../components/Card'
import { triggerEmergency, getEmergencies } from '../api/api'

export default function EmergencyPage(){
  const [type, setType] = useState('accident')
  const [location, setLocation] = useState('')
  const [list, setList] = useState([])

  useEffect(()=>{
    fetchList()
    // simple polling every 7s (si la gateway ne gère pas streams)
    const id = setInterval(fetchList, 7000)
    return ()=> clearInterval(id)
  },[])

  function fetchList(){
    getEmergencies().then(setList).catch(()=>{})
  }

  function handleSend(){
    if(!location) return alert('donne la localisation')
    triggerEmergency({ type, location }).then(()=>{
      setLocation('')
      fetchList()
    }).catch(()=> alert('Erreur en envoyant l\'alerte'))
  }

  return (
    <div className="grid">
      <Card title="Envoyer une alerte d'urgence">
        <label className="small">Type</label>
        <select className="input" value={type} onChange={(e)=>setType(e.target.value)}>
          <option value="accident">Accident</option>
          <option value="fire">Incendie</option>
          <option value="medical">Médical</option>
        </select>
        <label className="small" style={{marginTop:8}}>Localisation</label>
        <input className="input" value={location} onChange={(e)=>setLocation(e.target.value)} placeholder="ex: Avenue Habib Bourguiba"/>
        <div style={{marginTop:8}}>
          <button className="button" onClick={handleSend}>Envoyer</button>
        </div>
      </Card>

      <Card title="Alertes en cours">
        {list.length===0 ? <div className="small">Aucune alerte</div> : (
          list.map((e,i)=> <div key={i} className="small">{e.type} - {e.location} - {new Date(e.time).toLocaleString()}</div>)
        )}
      </Card>
    </div>
  )
}
