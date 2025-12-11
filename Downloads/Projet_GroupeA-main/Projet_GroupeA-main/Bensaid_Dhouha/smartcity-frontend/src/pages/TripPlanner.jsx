import React, { useState } from 'react'
import Card from '../components/Card'
import { planTrip } from '../api/api'

export default function TripPlanner(){
  const [start, setStart] = useState('')
  const [destination, setDestination] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  async function handlePlan(){
    setLoading(true); setResult(null)
    try{
      const r = await planTrip({ start, destination })
      setResult(r)
    }catch(e){
      setResult({error:true})
    }finally{
      setLoading(false)
    }
  }

  return (
    <div className="grid">
      <Card title="Planifier un trajet">
        <input className="input" placeholder="Départ" value={start} onChange={(e)=>setStart(e.target.value)} style={{marginBottom:8}}/>
        <input className="input" placeholder="Destination" value={destination} onChange={(e)=>setDestination(e.target.value)} />
        <div style={{marginTop:8}}>
          <button className="button" onClick={handlePlan} disabled={loading}>{loading ? 'Chargement...' : 'Planifier'}</button>
        </div>

        {result && result.error && <div className="small">Erreur lors de l'orchestration</div>}

        {result && !result.error && (
          <div style={{marginTop:12}}>
            <div className="small">AQI: {result.aqi}</div>
            <div className="small">Alternative proposée: {result.alternative || 'Aucune'}</div>
            <div className="small">Horaires: {result.schedule ? result.schedule.times?.join(', ') : 'N/A'}</div>
            <div className="small">Recommandation: {result.recommendation}</div>
          </div>
        )}
      </Card>
    </div>
  )
}
