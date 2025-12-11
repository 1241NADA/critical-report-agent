import { useState, useEffect } from 'react'
import { mobilityAPI, citizenAPI, healthAPI } from '../api'
import { Bus, Activity, Calendar, Users, CheckCircle, XCircle } from 'lucide-react'

function Dashboard() {
  const [stats, setStats] = useState({
    vehicles: 0,
    schedules: 0,
    traffic: 0,
    citizens: 0,
  })
  const [health, setHealth] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    loadDashboardData()
    const interval = setInterval(loadDashboardData, 30000) // Refresh every 30s
    return () => clearInterval(interval)
  }, [])

  const loadDashboardData = async () => {
    try {
      setLoading(true)
      setError(null)

      // Load stats
      const [vehiclesRes, schedulesRes, trafficRes, citizensRes] = await Promise.allSettled([
        mobilityAPI.getVehicles(),
        mobilityAPI.getSchedules(),
        mobilityAPI.getTraffic(),
        citizenAPI.getCitizens(),
      ])

      setStats({
        vehicles: vehiclesRes.status === 'fulfilled' ? vehiclesRes.value.data.data?.length || 0 : 0,
        schedules: schedulesRes.status === 'fulfilled' ? schedulesRes.value.data.data?.length || 0 : 0,
        traffic: trafficRes.status === 'fulfilled' ? trafficRes.value.data.data?.length || 0 : 0,
        citizens: citizensRes.status === 'fulfilled' ? citizensRes.value.data.data?.citizens?.length || 0 : 0,
      })

      // Check health
      const [gatewayHealth, orchestratorHealth] = await Promise.allSettled([
        healthAPI.gateway(),
        healthAPI.orchestrator(),
      ])

      setHealth({
        gateway: gatewayHealth.status === 'fulfilled' ? gatewayHealth.value.data.status : 'error',
        orchestrator: orchestratorHealth.status === 'fulfilled' ? orchestratorHealth.value.data.status : 'error',
      })

      setLoading(false)
    } catch (err) {
      setError(err.message)
      setLoading(false)
    }
  }

  if (loading && !stats.vehicles) {
    return <div className="loading">Loading dashboard...</div>
  }

  return (
    <div>
      {error && <div className="error">⚠️ {error}</div>}
      
      {/* Service Health */}
      <div className="card">
        <h2>🔧 System Health</h2>
        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
          <ServiceStatus name="API Gateway" status={health.gateway} port="3000" />
          <ServiceStatus name="Orchestrator" status={health.orchestrator} port="3001" />
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-3">
        <div className="stat-card" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
          <Bus size={32} style={{ marginBottom: '12px' }} />
          <div className="value">{stats.vehicles}</div>
          <div className="label">Active Vehicles</div>
        </div>

        <div className="stat-card" style={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' }}>
          <Activity size={32} style={{ marginBottom: '12px' }} />
          <div className="value">{stats.traffic}</div>
          <div className="label">Traffic Zones</div>
        </div>

        <div className="stat-card" style={{ background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' }}>
          <Calendar size={32} style={{ marginBottom: '12px' }} />
          <div className="value">{stats.schedules}</div>
          <div className="label">Schedules</div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h2>⚡ Quick Actions</h2>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button className="button" onClick={() => window.location.href = '/vehicles'}>
            View Vehicles
          </button>
          <button className="button" onClick={() => window.location.href = '/traffic'}>
            Traffic Monitor
          </button>
          <button className="button" onClick={() => window.location.href = '/workflows'}>
            Run Workflows
          </button>
          <button className="button" onClick={async () => {
            try {
              await mobilityAPI.seed()
              alert('Sample data added! Refresh the page.')
            } catch (err) {
              alert('Error seeding data: ' + err.message)
            }
          }}>
            Seed Sample Data
          </button>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card">
        <h2>📊 System Overview</h2>
        <p style={{ color: '#666', marginBottom: '16px' }}>
          The Smart City Platform is running with {stats.vehicles} vehicles being tracked across {stats.traffic} zones.
          {stats.schedules > 0 && ` ${stats.schedules} transport schedules are active.`}
        </p>
        <div style={{ padding: '16px', background: '#f9fafb', borderRadius: '8px' }}>
          <strong>💡 Getting Started:</strong>
          <ul style={{ marginTop: '8px', marginLeft: '20px', color: '#666' }}>
            <li>View and manage vehicles in the Vehicles tab</li>
            <li>Monitor real-time traffic conditions</li>
            <li>Check transport schedules and routes</li>
            <li>Run multi-service workflows for insights</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

function ServiceStatus({ name, status, port }) {
  const isHealthy = status === 'healthy'
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      padding: '12px 16px',
      background: isHealthy ? '#d1fae5' : '#fee2e2',
      borderRadius: '8px',
      flex: '1',
      minWidth: '200px'
    }}>
      {isHealthy ? <CheckCircle size={20} color="#059669" /> : <XCircle size={20} color="#dc2626" />}
      <div>
        <div style={{ fontWeight: '600', color: '#333' }}>{name}</div>
        <div style={{ fontSize: '12px', color: '#666' }}>Port {port}</div>
      </div>
    </div>
  )
}

export default Dashboard
