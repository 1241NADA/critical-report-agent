import React, { useEffect, useState } from 'react'
import Card from '../components/Card'
import { getAQI, getTraffic, getEmergencies } from '../api/api'

export default function Dashboard(){
  const [aqi, setAqi] = useState(null)
  const [traffic, setTraffic] = useState(null)
  const [emergencies, setEmergencies] = useState([])

  useEffect(()=>{
    getAQI('centre').then(d=>setAqi(d)).catch(()=>setAqi(null))
    getTraffic().then(d=>setTraffic(d)).catch(()=>setTraffic(null))
    getEmergencies().then(d=>setEmergencies(d || [])).catch(()=>setEmergencies([]))
  },[])

  return (
    <div className="grid">
      <Card title="Qualité de l'air">
        {aqi ? (
          <>
            <div className="small">Zone: {aqi.zone}</div>
            <div>Index AQI: <strong>{aqi.aqi}</strong></div>
            <div className="small">Principaux polluants: {aqi.pollutants?.join(', ')}</div>
          </>
        ) : <div className="small">Impossible de charger AQI</div>}
      </Card>

      <Card title="Trafic">
        {traffic ? (
          <>
            <div className="small">Statut: {traffic.status}</div>
            <div>Perturbations: {traffic.events?.length || 0}</div>
          </>
        ) : <div className="small">Impossible de charger trafic</div>}
      </Card>

      <Card title="Alertes d'urgence">
        {emergencies.length>0 ? (
          emergencies.map((e, i)=> <div key={i} className="small">{e.type} — {e.location} — {new Date(e.time).toLocaleString()}</div>)
        ) : <div className="small">Aucune alerte</div>}
      </Card>
    </div>
  )
}
