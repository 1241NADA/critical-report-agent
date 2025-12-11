import { useEffect, useState } from 'react'
import { airQualityAPI } from '../api'
import { CloudSun, Droplet, Wind, Target } from 'lucide-react'

const initialForm = {
  zoneId: '',
  aqiIndex: '',
  pm25: '',
  pm10: '',
  o3: '',
  no2: '',
  so2: '',
  co: '',
}

function AirQuality() {
  const [zones, setZones] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selectedZone, setSelectedZone] = useState(null)
  const [pollutantDetails, setPollutantDetails] = useState(null)
  const [formData, setFormData] = useState(initialForm)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    loadZones()
  }, [])

  const loadZones = async () => {
    try {
      setLoading(true)
      const response = await airQualityAPI.getAllZones()
      const zoneList = response.data.zones || []
      setZones(zoneList)
      if (zoneList.length && !selectedZone) {
        handleSelectZone(zoneList[0].zoneId)
      }
      setError(null)
    } catch (err) {
      setError(err.message || 'Unable to load air quality zones')
    } finally {
      setLoading(false)
    }
  }

  const handleSelectZone = async (zoneId) => {
    try {
      const summary = zones.find((z) => z.zoneId === zoneId)
      setSelectedZone(summary)
      setFormData((prev) => ({
        ...prev,
        zoneId,
        aqiIndex: summary?.aqiIndex || '',
      }))
      const response = await airQualityAPI.getPollutants(zoneId)
      setPollutantDetails(response.data.pollutants)
      setMessage('')
    } catch (err) {
      setMessage(`Failed to load pollutant data: ${err.message}`)
    }
  }

  const handleFormChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleUpdateZone = async (event) => {
    event.preventDefault()
    if (!formData.zoneId) {
      setMessage('Please choose a zone to update')
      return
    }

    try {
      setSaving(true)
      await airQualityAPI.updateZone({
        zoneId: formData.zoneId,
        aqiIndex: Number(formData.aqiIndex) || 0,
        pm25: Number(formData.pm25) || 0,
        pm10: Number(formData.pm10) || 0,
        o3: Number(formData.o3) || 0,
        no2: Number(formData.no2) || 0,
        so2: Number(formData.so2) || 0,
        co: Number(formData.co) || 0,
      })
      setMessage('✅ Air quality updated successfully')
      setTimeout(() => setMessage(''), 5000)
      await loadZones()
      if (formData.zoneId) {
        await handleSelectZone(formData.zoneId)
      }
    } catch (err) {
      setMessage(`Failed to update air quality: ${err.message}`)
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return <div className="loading">Loading air quality dashboard...</div>
  }

  return (
    <div className="card" style={{ padding: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ marginBottom: '4px' }}>🌤️ Air Quality Dashboard (SOAP)</h2>
          <p style={{ color: '#6b7280' }}>Real-time AQI data served from the SOAP service via API Gateway</p>
        </div>
        <button className="button" onClick={loadZones}>
          Refresh Zones
        </button>
      </div>

      {error && <div className="error" style={{ marginTop: '12px' }}>⚠️ {error}</div>}

      <div className="grid grid-3" style={{ marginTop: '24px' }}>
        <div className="stat-card" style={{ background: '#4f46e5' }}>
          <div className="value">{zones.length}</div>
          <div className="label">Tracked Zones</div>
        </div>
        <div className="stat-card" style={{ background: '#f97316' }}>
          <div className="value">
            {zones.filter((z) => z.aqiIndex > 100).length}
          </div>
          <div className="label">Unhealthy Areas</div>
        </div>
        <div className="stat-card" style={{ background: '#14b8a6' }}>
          <div className="value">
            {Math.min(...zones.map((z) => z.aqiIndex)) || '-'}
          </div>
          <div className="label">Best AQI</div>
        </div>
      </div>

      <div style={{ marginTop: '32px', display: 'grid', gridTemplateColumns: '280px 1fr', gap: '24px' }}>
        <div style={{ borderRight: '1px solid #e5e7eb', paddingRight: '16px' }}>
          <h3 style={{ marginBottom: '12px' }}>Zones</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '420px', overflowY: 'auto' }}>
            {zones.map((zone) => (
              <button
                key={zone.zoneId}
                onClick={() => handleSelectZone(zone.zoneId)}
                className="button"
                style={{
                  justifyContent: 'flex-start',
                  background: selectedZone?.zoneId === zone.zoneId ? '#1d4ed8' : '#e0e7ff',
                  color: selectedZone?.zoneId === zone.zoneId ? '#fff' : '#1e3a8a',
                }}
              >
                <CloudSun size={18} style={{ marginRight: '8px' }} />
                {zone.zoneName}
                <span style={{ marginLeft: 'auto', fontWeight: 600 }}>AQI {zone.aqiIndex}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          {selectedZone ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{
                padding: '20px',
                borderRadius: '12px',
                background: '#f8fafc',
                border: '1px solid #e2e8f0',
              }}>
                <h3 style={{ marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Target size={18} />
                  {selectedZone.zoneName}
                </h3>
                <p style={{ color: '#475569' }}>Zone ID: {selectedZone.zoneId}</p>
                <p style={{ color: '#475569', marginTop: '8px' }}>
                  Current AQI: <strong>{selectedZone.aqiIndex}</strong>
                </p>
              </div>

              {pollutantDetails && (
                <div className="grid grid-3">
                  {Object.entries(pollutantDetails).map(([key, value]) => (
                    <div key={key} className="stat-card" style={{ background: '#0ea5e9' }}>
                      <div className="value">{value}</div>
                      <div className="label">{key.toUpperCase()}</div>
                    </div>
                  ))}
                </div>
              )}

              <form onSubmit={handleUpdateZone} style={{ display: 'grid', gap: '12px' }}>
                <h3>Update Air Quality Readings</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: '12px' }}>
                  {Object.keys(initialForm).map((field) => (
                    field === 'zoneId' ? (
                      <select
                        key={field}
                        value={formData.zoneId}
                        onChange={(e) => handleFormChange('zoneId', e.target.value)}
                        style={{ padding: '10px', borderRadius: '8px', border: '1px solid #cbd5f5' }}
                        required
                      >
                        <option value="">Select Zone</option>
                        {zones.map((zone) => (
                          <option key={zone.zoneId} value={zone.zoneId}>{zone.zoneName}</option>
                        ))}
                      </select>
                    ) : (
                      <input
                        key={field}
                        type="number"
                        step="0.1"
                        placeholder={field.toUpperCase()}
                        value={formData[field]}
                        onChange={(e) => handleFormChange(field, e.target.value)}
                        style={{ padding: '10px', borderRadius: '8px', border: '1px solid #cbd5f5' }}
                      />
                    )
                  ))}
                </div>
                <button className="button" type="submit" disabled={saving}>
                  {saving ? 'Updating...' : 'Update Zone Metrics'}
                </button>
              </form>

              {message && (
                <div style={{
                  padding: '12px 16px',
                  background: message.startsWith('✅') ? '#dcfce7' : '#fee2e2',
                  border: `1px solid ${message.startsWith('✅') ? '#16a34a' : '#ef4444'}`,
                  borderRadius: '8px',
                  color: '#1f2937',
                }}>
                  {message}
                </div>
              )}
            </div>
          ) : (
            <div className="empty-state">
              <CloudSun size={64} />
              <p>Select a zone to view details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default AirQuality
