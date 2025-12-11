import React, { useState } from 'react'
import Card from '../components/Card'
import { getAQI, getPollutants, compareZones } from '../api/api'

export default function AirQualityPage(){
  const [zone, setZone] = useState('')
  const [result, setResult] = useState(null)
  const [poll, setPoll] = useState(null)
  const [compare, setCompare] = useState(null)
  const [z1, setZ1] = useState('')
  const [z2, setZ2] = useState('')

  const handleFetch = async ()=>{
    setResult(null); setPoll(null)
    try {
      const a = await getAQI(zone)
      setResult(a)
      const p = await getPollutants(zone)
      setPoll(p)
    } catch(e){
      setResult({error: true})
    }
  }

  const handleCompare = async ()=>{
    try{
      const r = await compareZones(z1, z2)
      setCompare(r)
    }catch(e){ setCompare({error:true})}
  }

  return (
    <div className="grid">
      <Card title="Vérifier AQI">
        <input className="input" placeholder="Zone (ex: centre)" value={zone} onChange={(e)=>setZone(e.target.value)}/>
        <div style={{marginTop:8}}>
          <button className="button" onClick={handleFetch}>Vérifier</button>
        </div>

        {result && result.error && <div className="small">Erreur lors de la requête</div>}

        {result && !result.error && (
          <div style={{marginTop:8}}>
            <div className="small">Zone: {result.zone}</div>
            <div>AQI: <strong>{result.aqi}</strong></div>
          </div>
        )}
      </Card>

      <Card title="Polluants">
        {poll ? (
          <ul>
            {Object.entries(poll).map(([k,v])=> <li key={k} className="small">{k}: {v}</li>)}
          </ul>
        ) : <div className="small">Aucune donnée</div>}
      </Card>

      <Card title="Comparer deux zones">
        <input className="input" placeholder="Zone 1" value={z1} onChange={(e)=>setZ1(e.target.value)} style={{marginBottom:6}}/>
        <input className="input" placeholder="Zone 2" value={z2} onChange={(e)=>setZ2(e.target.value)} />
        <div style={{marginTop:8}}>
          <button className="button" onClick={handleCompare}>Comparer</button>
        </div>
        {compare && !compare.error && (
          <div style={{marginTop:8}}>
            <div className="small">Zone1 AQI: {compare.zone1?.aqi}</div>
            <div className="small">Zone2 AQI: {compare.zone2?.aqi}</div>
            <div>Recommandation: {compare.recommendation}</div>
          </div>
        )}
      </Card>
    </div>
  )
}
