import React, { useEffect, useState } from 'react'
import Card from '../components/Card'
import { getLines, getLineSchedule, getTraffic } from '../api/api'

export default function TransportPage(){
  const [lines, setLines] = useState([])
  const [selected, setSelected] = useState(null)
  const [schedule, setSchedule] = useState(null)
  const [traffic, setTrafficState] = useState(null)

  useEffect(()=>{
    getLines().then(setLines).catch(()=>setLines([]))
    getTraffic().then(setTrafficState).catch(()=>setTrafficState(null))
  },[])

  function handleSelect(lineId){
    setSelected(lineId)
    setSchedule(null)
    getLineSchedule(lineId).then(setSchedule).catch(()=>setSchedule(null))
  }

  return (
    <div className="grid">
      <Card title="Lignes de transport">
        {lines.length===0 ? <div className="small">Aucune ligne trouvée</div> : (
          <ul>
            {lines.map(l => (
              <li key={l.id} style={{marginBottom:8}}>
                <strong>{l.name}</strong> — {l.type}
                <div style={{marginTop:6}}>
                  <button className="button" onClick={()=>handleSelect(l.id)}>Voir horaires</button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Card>

      <Card title="Horaires">
        {selected ? (
          schedule ? (
            <div>
              <div className="small">Ligne {schedule.line}</div>
              <ul>
                {schedule.times.map((t, i)=> <li key={i}>{t}</li>)}
              </ul>
            </div>
          ) : <div className="small">Chargement horaires...</div>
        ) : <div className="small">Sélectionne une ligne</div>}
      </Card>

      <Card title="État du trafic">
        {traffic ? (
          <>
            <div className="small">{traffic.status}</div>
            <div>Incidents: {traffic.incidents?.length || 0}</div>
          </>
        ) : <div className="small">Impossible de charger l'état du trafic</div>}
      </Card>
    </div>
  )
}
