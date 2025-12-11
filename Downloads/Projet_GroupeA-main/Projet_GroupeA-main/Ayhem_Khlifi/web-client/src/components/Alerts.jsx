import { useEffect, useState } from 'react'
import { alertsAPI } from '../api'
import { Flame, ShieldAlert, ShieldCheck } from 'lucide-react'

const defaultAlert = {
  title: '',
  description: '',
  severity: 'MEDIUM',
  category: 'GENERAL',
}

function Alerts() {
  const [alerts, setAlerts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [formData, setFormData] = useState(defaultAlert)
  const [creating, setCreating] = useState(false)
  const [statusMessage, setStatusMessage] = useState('')

  useEffect(() => {
    refreshAlerts()
  }, [])

  const refreshAlerts = async () => {
    try {
      setLoading(true)
      const response = await alertsAPI.getActiveAlerts()
      setAlerts(response.data.alerts || [])
      setError(null)
    } catch (err) {
      setError(err.message || 'Unable to load alerts from gRPC service')
    } finally {
      setLoading(false)
    }
  }

  const handleFormChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleCreateAlert = async (event) => {
    event.preventDefault()
    if (!formData.title || !formData.description) {
      setStatusMessage('Please fill in the alert title and description')
      return
    }

    try {
      setCreating(true)
      await alertsAPI.createAlert({ ...formData })
      setStatusMessage('✅ Alert dispatched successfully via gRPC')
      setFormData(defaultAlert)
      await refreshAlerts()
    } catch (err) {
      setStatusMessage(`Failed to create alert: ${err.message}`)
    } finally {
      setCreating(false)
      setTimeout(() => setStatusMessage(''), 4000)
    }
  }

  const resolveAlert = async (alertId) => {
    try {
      await alertsAPI.updateAlertStatus(alertId, 'RESOLVED')
      setStatusMessage('Alert marked as resolved')
      await refreshAlerts()
    } catch (err) {
      setStatusMessage(`Failed to resolve alert: ${err.message}`)
    } finally {
      setTimeout(() => setStatusMessage(''), 4000)
    }
  }

  if (loading) {
    return <div className="loading">Loading critical alerts...</div>
  }

  return (
    <div className="card" style={{ padding: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ marginBottom: '4px' }}>🚨 Emergency Alerts (gRPC)</h2>
          <p style={{ color: '#6b7280' }}>Shows citywide alerts served by the gRPC Alerts service via API Gateway</p>
        </div>
        <button className="button" onClick={refreshAlerts}>
          Refresh Alerts
        </button>
      </div>

      {error && <div className="error" style={{ marginTop: '12px' }}>⚠️ {error}</div>}

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px', marginTop: '24px' }}>
        <div>
          <h3 style={{ marginBottom: '12px' }}>Active Alerts</h3>
          {alerts.length === 0 ? (
            <div className="empty-state">
              <ShieldCheck size={56} />
              <p>No active alerts. City systems are stable.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {alerts.map((alert) => {
                const createdAt = alert.timestamp ? new Date(alert.timestamp).toLocaleString() : 'Unknown time'
                return (
                  <div
                    key={alert.alert_id}
                    style={{
                      border: '1px solid #fee2e2',
                      borderRadius: '12px',
                      padding: '16px',
                      background: '#fef2f2',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '8px',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Flame color="#ef4444" />
                        <div>
                          <div style={{ fontWeight: 600 }}>{alert.title}</div>
                          <div style={{ fontSize: '12px', color: '#dc2626' }}>
                            {alert.severity} • {(alert.alert_type || 'GENERAL').toUpperCase()}
                          </div>
                        </div>
                      </div>
                      <span style={{ fontSize: '12px', color: '#6b7280' }}>{createdAt}</span>
                    </div>
                    <p style={{ margin: 0, color: '#444' }}>{alert.description}</p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ fontSize: '13px', color: '#6b7280' }}>Status: {alert.status}</div>
                      {alert.status !== 'RESOLVED' && (
                        <button className="button" onClick={() => resolveAlert(alert.alert_id)}>
                          Mark Resolved
                        </button>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        <div>
          <h3 style={{ marginBottom: '12px' }}>Dispatch New Alert</h3>
          <form onSubmit={handleCreateAlert} style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            border: '1px solid #e5e7eb',
            borderRadius: '12px',
            padding: '16px',
            background: '#fff7ed',
          }}>
            <input
              type="text"
              placeholder="Alert title"
              value={formData.title}
              onChange={(e) => handleFormChange('title', e.target.value)}
              style={{ padding: '10px', borderRadius: '8px', border: '1px solid #fed7aa' }}
              required
            />
            <textarea
              placeholder="Describe the situation"
              value={formData.description}
              onChange={(e) => handleFormChange('description', e.target.value)}
              rows={4}
              style={{ padding: '10px', borderRadius: '8px', border: '1px solid #fed7aa', resize: 'vertical' }}
              required
            />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <select
                value={formData.severity}
                onChange={(e) => handleFormChange('severity', e.target.value)}
                style={{ padding: '10px', borderRadius: '8px', border: '1px solid #fed7aa' }}
              >
                <option value="LOW">Low</option>
                <option value="MEDIUM">Medium</option>
                <option value="HIGH">High</option>
                <option value="CRITICAL">Critical</option>
              </select>
              <input
                type="text"
                placeholder="Category (e.g., WEATHER)"
                value={formData.category}
                onChange={(e) => handleFormChange('category', e.target.value)}
                style={{ padding: '10px', borderRadius: '8px', border: '1px solid #fed7aa' }}
              />
            </div>
            <button type="submit" className="button" disabled={creating}>
              {creating ? 'Dispatching…' : 'Send Alert'}
            </button>
          </form>

          {statusMessage && (
            <div style={{
              marginTop: '12px',
              padding: '12px 16px',
              borderRadius: '8px',
              border: statusMessage.startsWith('✅') ? '1px solid #16a34a' : '1px solid #ef4444',
              background: statusMessage.startsWith('✅') ? '#dcfce7' : '#fee2e2',
            }}>
              {statusMessage}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Alerts
