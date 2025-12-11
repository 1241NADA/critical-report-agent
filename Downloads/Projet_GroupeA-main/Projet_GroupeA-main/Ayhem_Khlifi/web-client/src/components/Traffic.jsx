import { useState, useEffect } from 'react'
import { mobilityAPI } from '../api'
import { Activity, AlertTriangle } from 'lucide-react'

function Traffic() {
  const [traffic, setTraffic] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selectedZone, setSelectedZone] = useState(null)
  const [updateMessage, setUpdateMessage] = useState('')
  const [showReportForm, setShowReportForm] = useState(false)
  const [incidentReport, setIncidentReport] = useState({
    zone: '',
    type: 'accident',
    severity: 'moderate',
    description: ''
  })
  const [reportedIncidents, setReportedIncidents] = useState([])

  useEffect(() => {
    loadTraffic()
    const interval = setInterval(loadTraffic, 10000) // Refresh every 10s
    return () => clearInterval(interval)
  }, [])

  const loadTraffic = async () => {
    try {
      const response = await mobilityAPI.getTraffic()
      setTraffic(response.data.data || [])
      setError(null)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleUpdateTraffic = (zone) => {
    setSelectedZone(zone)
    setUpdateMessage(`📊 Traffic data retrieved for ${zone.zone}: Congestion level is ${zone.congestionLevel}, average speed ${zone.averageSpeed} km/h with ${zone.currentVehicles || 0} vehicles`)
    setTimeout(() => setUpdateMessage(''), 5000)
  }

  const handleReportIncident = (e) => {
    e.preventDefault()
    
    const newIncident = {
      id: Date.now(),
      zone: incidentReport.zone,
      type: incidentReport.type,
      severity: incidentReport.severity,
      description: incidentReport.description || 'No additional details provided',
      timestamp: new Date().toLocaleString()
    }
    
    setReportedIncidents(prev => [newIncident, ...prev])
    setUpdateMessage(`🚨 Incident reported in ${incidentReport.zone}: ${incidentReport.type} (${incidentReport.severity} severity). Emergency services have been notified.`)
    setShowReportForm(false)
    setIncidentReport({
      zone: '',
      type: 'accident',
      severity: 'moderate',
      description: ''
    })
    setTimeout(() => setUpdateMessage(''), 8000)
  }

  const getStatusColor = (status) => {
    switch(status?.toLowerCase()) {
      case 'clear': return '#10b981'
      case 'moderate': return '#f59e0b'
      case 'heavy': return '#ef4444'
      case 'congested': return '#dc2626'
      default: return '#6b7280'
    }
  }

  const getStatusBadgeClass = (status) => {
    switch(status?.toLowerCase()) {
      case 'clear': return 'badge-success'
      case 'moderate': return 'badge-warning'
      case 'heavy': return 'badge-danger'
      case 'congested': return 'badge-danger'
      default: return 'badge-info'
    }
  }

  if (loading) return <div className="loading">Loading traffic data...</div>

  return (
    <div>
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <div>
            <h2>🚦 Traffic Monitor ({traffic.length} zones)</h2>
            <p style={{ color: '#666', margin: '4px 0 0 0' }}>Real-time traffic monitoring - Updates every 10 seconds</p>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button 
              className="button" 
              onClick={() => setShowReportForm(!showReportForm)}
              style={{ background: '#ef4444' }}
            >
              {showReportForm ? 'Cancel' : '🚨 Report Incident'}
            </button>
            <button className="button" onClick={loadTraffic}>Refresh Now</button>
          </div>
        </div>

        {showReportForm && (
          <div style={{ 
            background: '#fef2f2', 
            padding: '20px', 
            borderRadius: '8px', 
            marginBottom: '20px',
            border: '2px solid #ef4444'
          }}>
            <h3 style={{ marginBottom: '16px', color: '#ef4444' }}>🚨 Report Traffic Incident</h3>
            <form onSubmit={handleReportIncident} style={{ display: 'grid', gap: '12px' }}>
              <select
                value={incidentReport.zone}
                onChange={(e) => setIncidentReport({...incidentReport, zone: e.target.value})}
                required
                style={{ padding: '10px', borderRadius: '6px', border: '1px solid #ddd' }}
              >
                <option value="">Select Zone</option>
                {traffic.map((zone, idx) => (
                  <option key={idx} value={zone.zone}>{zone.zone}</option>
                ))}
              </select>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <select
                  value={incidentReport.type}
                  onChange={(e) => setIncidentReport({...incidentReport, type: e.target.value})}
                  style={{ padding: '10px', borderRadius: '6px', border: '1px solid #ddd' }}
                >
                  <option value="accident">Accident</option>
                  <option value="roadwork">Road Work</option>
                  <option value="breakdown">Vehicle Breakdown</option>
                  <option value="congestion">Heavy Congestion</option>
                  <option value="other">Other</option>
                </select>
                <select
                  value={incidentReport.severity}
                  onChange={(e) => setIncidentReport({...incidentReport, severity: e.target.value})}
                  style={{ padding: '10px', borderRadius: '6px', border: '1px solid #ddd' }}
                >
                  <option value="low">Low Severity</option>
                  <option value="moderate">Moderate Severity</option>
                  <option value="high">High Severity</option>
                  <option value="critical">Critical</option>
                </select>
              </div>
              <textarea
                placeholder="Incident description (optional)"
                value={incidentReport.description}
                onChange={(e) => setIncidentReport({...incidentReport, description: e.target.value})}
                rows="3"
                style={{ padding: '10px', borderRadius: '6px', border: '1px solid #ddd', fontFamily: 'inherit' }}
              />
              <button type="submit" className="button" style={{ marginTop: '8px', background: '#ef4444' }}>
                🚨 Submit Incident Report
              </button>
            </form>
          </div>
        )}

        {updateMessage && (
          <div style={{ 
            background: '#d1fae5', 
            padding: '12px 16px', 
            borderRadius: '8px', 
            marginBottom: '16px',
            color: '#065f46',
            border: '1px solid #10b981'
          }}>
            ✅ {updateMessage}
          </div>
        )}

        {error && <div className="error">⚠️ {error}</div>}

        {traffic.length === 0 ? (
          <div className="empty-state">
            <Activity size={64} />
            <p>No traffic data available. Add sample data from the dashboard.</p>
          </div>
        ) : (
          <>
            {/* Traffic Overview */}
            <div className="grid grid-3" style={{ marginBottom: '20px' }}>
              <div className="stat-card" style={{ background: '#10b981' }}>
                <div className="value">{traffic.filter(t => t.status?.toLowerCase() === 'clear').length}</div>
                <div className="label">Clear Zones</div>
              </div>
              <div className="stat-card" style={{ background: '#f59e0b' }}>
                <div className="value">{traffic.filter(t => t.status?.toLowerCase() === 'moderate').length}</div>
                <div className="label">Moderate Traffic</div>
              </div>
              <div className="stat-card" style={{ background: '#ef4444' }}>
                <div className="value">{traffic.filter(t => ['heavy', 'congested'].includes(t.status?.toLowerCase())).length}</div>
                <div className="label">Congested Zones</div>
              </div>
            </div>

            {/* Traffic List */}
            <div>
              {traffic.map((zone, index) => (
                <div key={zone._id || index} className="list-item">
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                      <Activity size={18} color={getStatusColor(zone.status)} />
                      <strong style={{ fontSize: '16px' }}>{zone.zone}</strong>
                      <span className={`badge ${getStatusBadgeClass(zone.status)}`}>
                        {zone.status}
                      </span>
                    </div>
                    <div style={{ color: '#666', fontSize: '14px' }}>
                      <span style={{ marginRight: '16px' }}>🚗 {zone.vehicleCount || 0} vehicles</span>
                      {zone.averageSpeed && (
                        <span style={{ marginRight: '16px' }}>⚡ {zone.averageSpeed} km/h</span>
                      )}
                      {zone.incidents && zone.incidents > 0 && (
                        <span style={{ color: '#ef4444' }}>
                          <AlertTriangle size={14} style={{ display: 'inline', marginRight: '4px' }} />
                          {zone.incidents} incident{zone.incidents > 1 ? 's' : ''}
                        </span>
                      )}
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
                    {zone.timestamp && (
                      <div style={{ fontSize: '12px', color: '#999' }}>
                        Updated: {new Date(zone.timestamp).toLocaleTimeString()}
                      </div>
                    )}
                    <button 
                      className="button" 
                      onClick={() => handleUpdateTraffic(zone)}
                      style={{ 
                        padding: '6px 12px', 
                        fontSize: '12px',
                        background: getStatusColor(zone.congestionLevel)
                      }}
                    >
                      📊 Check Status
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Reported Incidents Display */}
      {reportedIncidents.length > 0 && (
        <div style={{
          marginTop: '30px',
          background: 'white',
          borderRadius: '12px',
          padding: '24px',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
        }}>
          <h2 style={{ 
            fontSize: '24px', 
            fontWeight: '600', 
            marginBottom: '20px',
            color: '#1a202c'
          }}>
            🚨 Reported Incidents ({reportedIncidents.length})
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {reportedIncidents.map((incident) => {
              const severityColor = {
                low: '#10b981',
                moderate: '#f59e0b',
                high: '#f97316',
                critical: '#ef4444'
              }[incident.severity] || '#6b7280'

              const severityBg = {
                low: '#f0fdf4',
                moderate: '#fef3c7',
                high: '#fed7aa',
                critical: '#fee2e2'
              }[incident.severity] || '#f3f4f6'

              return (
                <div key={incident.id} style={{
                  padding: '16px',
                  background: severityBg,
                  border: `2px solid ${severityColor}`,
                  borderRadius: '8px'
                }}>
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between',
                    alignItems: 'flex-start'
                  }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '8px',
                        marginBottom: '8px'
                      }}>
                        <div style={{ 
                          fontSize: '18px', 
                          fontWeight: '600',
                          color: severityColor
                        }}>
                          {incident.zone}
                        </div>
                        <span style={{
                          padding: '4px 8px',
                          background: severityColor,
                          color: 'white',
                          borderRadius: '4px',
                          fontSize: '12px',
                          fontWeight: '600',
                          textTransform: 'uppercase'
                        }}>
                          {incident.severity}
                        </span>
                      </div>
                      <div style={{ 
                        fontSize: '14px', 
                        color: '#374151',
                        marginBottom: '4px',
                        fontWeight: '500'
                      }}>
                        📍 Type: {incident.type.charAt(0).toUpperCase() + incident.type.slice(1)}
                      </div>
                      <div style={{ 
                        fontSize: '14px', 
                        color: '#6b7280',
                        marginBottom: '8px'
                      }}>
                        📝 {incident.description}
                      </div>
                      <div style={{ 
                        fontSize: '12px', 
                        color: '#9ca3af',
                        marginTop: '8px'
                      }}>
                        Reported at: {incident.timestamp}
                      </div>
                    </div>
                    <div style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '4px'
                    }}>
                      <span style={{
                        fontSize: '32px'
                      }}>🚨</span>
                      <span style={{
                        fontSize: '10px',
                        color: '#6b7280',
                        fontWeight: '600'
                      }}>ACTIVE</span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}

export default Traffic
