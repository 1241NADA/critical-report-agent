import { useState, useEffect } from 'react'
import { mobilityAPI } from '../api'
import { Bus, Train, Navigation } from 'lucide-react'

function Vehicles() {
  const [vehicles, setVehicles] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [showAddForm, setShowAddForm] = useState(false)
  const [newVehicle, setNewVehicle] = useState({
    vehicleId: '',
    type: 'bus',
    line: '',
    latitude: '40.7128',
    longitude: '-74.0060',
    address: '',
    totalCapacity: '50',
    occupied: '0'
  })

  useEffect(() => {
    loadVehicles()
  }, [])

  const loadVehicles = async () => {
    try {
      setLoading(true)
      const response = await mobilityAPI.getVehicles()
      setVehicles(response.data.data || [])
      setError(null)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleAddVehicle = async (e) => {
    e.preventDefault()
    try {
      await mobilityAPI.createVehicle({
        vehicleId: newVehicle.vehicleId,
        type: newVehicle.type,
        line: newVehicle.line,
        status: 'active',
        currentLocation: {
          latitude: parseFloat(newVehicle.latitude),
          longitude: parseFloat(newVehicle.longitude),
          address: newVehicle.address
        },
        capacity: {
          total: parseInt(newVehicle.totalCapacity),
          occupied: parseInt(newVehicle.occupied)
        },
        nextStop: {
          stopId: 'STOP-NEW',
          name: 'Next Stop',
          estimatedArrival: new Date(Date.now() + 10 * 60000)
        }
      })
      alert('✅ Vehicle added successfully!')
      setShowAddForm(false)
      setNewVehicle({
        vehicleId: '',
        type: 'bus',
        line: '',
        latitude: '40.7128',
        longitude: '-74.0060',
        address: '',
        totalCapacity: '50',
        occupied: '0'
      })
      loadVehicles()
    } catch (err) {
      alert('❌ Failed to add vehicle: ' + err.message)
    }
  }

  const getVehicleIcon = (type) => {
    switch(type?.toLowerCase()) {
      case 'bus': return <Bus size={20} />
      case 'train': return <Train size={20} />
      default: return <Navigation size={20} />
    }
  }

  const getStatusBadge = (capacity) => {
    if (!capacity) return null
    const percentage = (capacity.occupied / capacity.total) * 100
    if (percentage >= 80) return <span className="badge badge-danger">Crowded</span>
    if (percentage >= 50) return <span className="badge badge-warning">Moderate</span>
    return <span className="badge badge-success">Available</span>
  }

  if (loading) return <div className="loading">Loading vehicles...</div>

  return (
    <div>
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <div>
            <h2>🚌 Vehicles ({vehicles.length})</h2>
            <p style={{ color: '#666', margin: '4px 0 0 0' }}>REST API - Mobility Service</p>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button className="button" onClick={() => setShowAddForm(!showAddForm)}>
              {showAddForm ? 'Cancel' : '+ Add Vehicle'}
            </button>
            <button className="button" onClick={loadVehicles}>Refresh</button>
          </div>
        </div>

        {showAddForm && (
          <div style={{ 
            background: '#f0f9ff', 
            padding: '20px', 
            borderRadius: '8px', 
            marginBottom: '20px',
            border: '2px solid #667eea'
          }}>
            <h3 style={{ marginBottom: '16px', color: '#667eea' }}>🚀 Deploy New Vehicle</h3>
            <form onSubmit={handleAddVehicle} style={{ display: 'grid', gap: '12px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <input
                  type="text"
                  placeholder="Vehicle ID (e.g., BUS-123)"
                  value={newVehicle.vehicleId}
                  onChange={(e) => setNewVehicle({...newVehicle, vehicleId: e.target.value})}
                  required
                  style={{ padding: '10px', borderRadius: '6px', border: '1px solid #ddd' }}
                />
                <select
                  value={newVehicle.type}
                  onChange={(e) => setNewVehicle({...newVehicle, type: e.target.value})}
                  style={{ padding: '10px', borderRadius: '6px', border: '1px solid #ddd' }}
                >
                  <option value="bus">Bus</option>
                  <option value="train">Train</option>
                  <option value="metro">Metro</option>
                </select>
              </div>
              <input
                type="text"
                placeholder="Line/Route Name"
                value={newVehicle.line}
                onChange={(e) => setNewVehicle({...newVehicle, line: e.target.value})}
                required
                style={{ padding: '10px', borderRadius: '6px', border: '1px solid #ddd' }}
              />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 2fr', gap: '12px' }}>
                <input
                  type="number"
                  step="0.0001"
                  placeholder="Latitude"
                  value={newVehicle.latitude}
                  onChange={(e) => setNewVehicle({...newVehicle, latitude: e.target.value})}
                  required
                  style={{ padding: '10px', borderRadius: '6px', border: '1px solid #ddd' }}
                />
                <input
                  type="number"
                  step="0.0001"
                  placeholder="Longitude"
                  value={newVehicle.longitude}
                  onChange={(e) => setNewVehicle({...newVehicle, longitude: e.target.value})}
                  required
                  style={{ padding: '10px', borderRadius: '6px', border: '1px solid #ddd' }}
                />
                <input
                  type="text"
                  placeholder="Address"
                  value={newVehicle.address}
                  onChange={(e) => setNewVehicle({...newVehicle, address: e.target.value})}
                  required
                  style={{ padding: '10px', borderRadius: '6px', border: '1px solid #ddd' }}
                />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <input
                  type="number"
                  placeholder="Total Capacity"
                  value={newVehicle.totalCapacity}
                  onChange={(e) => setNewVehicle({...newVehicle, totalCapacity: e.target.value})}
                  required
                  style={{ padding: '10px', borderRadius: '6px', border: '1px solid #ddd' }}
                />
                <input
                  type="number"
                  placeholder="Current Passengers"
                  value={newVehicle.occupied}
                  onChange={(e) => setNewVehicle({...newVehicle, occupied: e.target.value})}
                  required
                  style={{ padding: '10px', borderRadius: '6px', border: '1px solid #ddd' }}
                />
              </div>
              <button type="submit" className="button" style={{ marginTop: '8px' }}>
                🚀 Deploy Vehicle Now
              </button>
            </form>
          </div>
        )}

        {error && <div className="error">⚠️ {error}</div>}

        {vehicles.length === 0 ? (
          <div className="empty-state">
            <Bus size={64} />
            <p>No vehicles found. Click "Seed Sample Data" on the dashboard to add test data.</p>
          </div>
        ) : (
          <div className="grid grid-2">
            {vehicles.map(vehicle => (
              <div key={vehicle._id || vehicle.vehicleId} className="card" style={{ margin: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {getVehicleIcon(vehicle.type)}
                    <h3 style={{ margin: 0 }}>{vehicle.vehicleId}</h3>
                  </div>
                  {getStatusBadge(vehicle.capacity)}
                </div>

                <div style={{ color: '#666', marginBottom: '8px' }}>
                  <strong>Type:</strong> {vehicle.type}
                </div>

                <div style={{ color: '#666', marginBottom: '8px' }}>
                  <strong>Line:</strong> {vehicle.line}
                </div>

                {vehicle.currentLocation && (
                  <div style={{ color: '#666', marginBottom: '8px' }}>
                    <strong>Location:</strong> {vehicle.currentLocation.address || 'Unknown'}
                  </div>
                )}

                {vehicle.capacity && (
                  <div style={{ marginTop: '12px', padding: '12px', background: '#f9fafb', borderRadius: '6px' }}>
                    <div style={{ fontSize: '14px', color: '#666', marginBottom: '4px' }}>Capacity</div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                      <span style={{ fontSize: '12px' }}>{vehicle.capacity.occupied} occupied</span>
                      <span style={{ fontSize: '12px' }}>{vehicle.capacity.total} total</span>
                    </div>
                    <div style={{ background: '#e5e7eb', borderRadius: '4px', height: '8px', overflow: 'hidden' }}>
                      <div style={{
                        background: vehicle.capacity.occupied / vehicle.capacity.total >= 0.8 ? '#ef4444' :
                                  vehicle.capacity.occupied / vehicle.capacity.total >= 0.5 ? '#f59e0b' : '#10b981',
                        height: '100%',
                        width: `${(vehicle.capacity.occupied / vehicle.capacity.total) * 100}%`,
                        transition: 'width 0.3s'
                      }} />
                    </div>
                  </div>
                )}

                {vehicle.status && (
                  <div style={{ marginTop: '8px', fontSize: '14px', color: '#666' }}>
                    Status: <span className="badge badge-info">{vehicle.status}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Vehicles
