import { useState, useEffect } from 'react'
import { citizenAPI } from '../api'
import { Users, Mail, Phone, MapPin } from 'lucide-react'

function Citizens() {
  const [citizens, setCitizens] = useState([])
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [activeTab, setActiveTab] = useState('citizens')
  const [showAddForm, setShowAddForm] = useState(false)
  const [newCitizen, setNewCitizen] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    latitude: '40.7128',
    longitude: '-74.0060',
    zone: 'Downtown'
  })

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      setLoading(true)
      const [citizensRes, eventsRes] = await Promise.allSettled([
        citizenAPI.getCitizens(),
        citizenAPI.getEvents(),
      ])

      if (citizensRes.status === 'fulfilled') {
        setCitizens(citizensRes.value.data.data?.citizens || [])
      }
      if (eventsRes.status === 'fulfilled') {
        setEvents(eventsRes.value.data.data?.events || [])
      }
      setError(null)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleRegisterCitizen = async (e) => {
    e.preventDefault()
    try {
      const citizenId = `CIT-${Date.now()}`
      const mutation = `
        mutation {
          createCitizen(input: {
            citizenId: "${citizenId}"
            firstName: "${newCitizen.firstName}"
            lastName: "${newCitizen.lastName}"
            email: "${newCitizen.email}"
            phone: "${newCitizen.phone}"
            location: {
              latitude: ${parseFloat(newCitizen.latitude)}
              longitude: ${parseFloat(newCitizen.longitude)}
              address: "${newCitizen.address}"
              zone: "${newCitizen.zone}"
            }
            preferences: {
              alertNotifications: true
              newsletterSubscribed: true
              language: "en"
            }
          }) {
            citizenId
            firstName
            lastName
            email
          }
        }
      `
      await citizenAPI.query(mutation)
      alert('✅ Citizen registered successfully!')
      setShowAddForm(false)
      setNewCitizen({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        address: '',
        latitude: '40.7128',
        longitude: '-74.0060',
        zone: 'Downtown'
      })
      loadData()
    } catch (err) {
      alert('❌ Failed to register citizen: ' + err.message)
    }
  }

  if (loading) return <div className="loading">Loading citizen data...</div>

  return (
    <div>
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <div>
            <h2>👥 Citizen Services</h2>
            <p style={{ color: '#666', margin: '4px 0 0 0' }}>GraphQL API - Citizen Service</p>
          </div>
          {activeTab === 'citizens' && (
            <button className="button" onClick={() => setShowAddForm(!showAddForm)}>
              {showAddForm ? 'Cancel' : '+ Register Citizen'}
            </button>
          )}
        </div>

        {showAddForm && (
          <div style={{ 
            background: '#f0fdf4', 
            padding: '20px', 
            borderRadius: '8px', 
            marginBottom: '20px',
            border: '2px solid #10b981'
          }}>
            <h3 style={{ marginBottom: '16px', color: '#10b981' }}>📝 Register New Citizen</h3>
            <form onSubmit={handleRegisterCitizen} style={{ display: 'grid', gap: '12px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <input
                  type="text"
                  placeholder="First Name"
                  value={newCitizen.firstName}
                  onChange={(e) => setNewCitizen({...newCitizen, firstName: e.target.value})}
                  required
                  style={{ padding: '10px', borderRadius: '6px', border: '1px solid #ddd' }}
                />
                <input
                  type="text"
                  placeholder="Last Name"
                  value={newCitizen.lastName}
                  onChange={(e) => setNewCitizen({...newCitizen, lastName: e.target.value})}
                  required
                  style={{ padding: '10px', borderRadius: '6px', border: '1px solid #ddd' }}
                />
              </div>
              <input
                type="email"
                placeholder="Email Address"
                value={newCitizen.email}
                onChange={(e) => setNewCitizen({...newCitizen, email: e.target.value})}
                required
                style={{ padding: '10px', borderRadius: '6px', border: '1px solid #ddd' }}
              />
              <input
                type="tel"
                placeholder="Phone Number"
                value={newCitizen.phone}
                onChange={(e) => setNewCitizen({...newCitizen, phone: e.target.value})}
                required
                style={{ padding: '10px', borderRadius: '6px', border: '1px solid #ddd' }}
              />
              <input
                type="text"
                placeholder="Street Address"
                value={newCitizen.address}
                onChange={(e) => setNewCitizen({...newCitizen, address: e.target.value})}
                required
                style={{ padding: '10px', borderRadius: '6px', border: '1px solid #ddd' }}
              />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px' }}>
                <input
                  type="number"
                  step="0.0001"
                  placeholder="Latitude"
                  value={newCitizen.latitude}
                  onChange={(e) => setNewCitizen({...newCitizen, latitude: e.target.value})}
                  required
                  style={{ padding: '10px', borderRadius: '6px', border: '1px solid #ddd' }}
                />
                <input
                  type="number"
                  step="0.0001"
                  placeholder="Longitude"
                  value={newCitizen.longitude}
                  onChange={(e) => setNewCitizen({...newCitizen, longitude: e.target.value})}
                  required
                  style={{ padding: '10px', borderRadius: '6px', border: '1px solid #ddd' }}
                />
                <select
                  value={newCitizen.zone}
                  onChange={(e) => setNewCitizen({...newCitizen, zone: e.target.value})}
                  style={{ padding: '10px', borderRadius: '6px', border: '1px solid #ddd' }}
                >
                  <option value="Downtown">Downtown</option>
                  <option value="Uptown">Uptown</option>
                  <option value="Suburbs">Suburbs</option>
                  <option value="City Center">City Center</option>
                </select>
              </div>
              <button type="submit" className="button" style={{ marginTop: '8px', background: '#10b981' }}>
                ✅ Register Citizen
              </button>
            </form>
          </div>
        )}
        
        <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
          <button 
            className={`button ${activeTab === 'citizens' ? '' : ''}`}
            onClick={() => setActiveTab('citizens')}
            style={{ 
              background: activeTab === 'citizens' ? '#667eea' : '#f3f4f6',
              color: activeTab === 'citizens' ? 'white' : '#333'
            }}
          >
            Citizens ({citizens.length})
          </button>
          <button 
            className={`button ${activeTab === 'events' ? '' : ''}`}
            onClick={() => setActiveTab('events')}
            style={{ 
              background: activeTab === 'events' ? '#667eea' : '#f3f4f6',
              color: activeTab === 'events' ? 'white' : '#333'
            }}
          >
            Events ({events.length})
          </button>
          <button className="button" onClick={loadData} style={{ marginLeft: 'auto' }}>
            Refresh
          </button>
        </div>

        {error && <div className="error">⚠️ {error}</div>}

        {activeTab === 'citizens' && (
          citizens.length === 0 ? (
            <div className="empty-state">
              <Users size={64} />
              <p>No citizens found. This data comes from the GraphQL API.</p>
              <p style={{ fontSize: '14px', color: '#999' }}>
                Make sure MongoDB is connected and the Citizen Service is running.
              </p>
            </div>
          ) : (
            <div className="grid grid-2">
              {citizens.map(citizen => (
                <div key={citizen.citizenId} className="card" style={{ margin: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                    <div style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      fontSize: '20px',
                      fontWeight: 'bold'
                    }}>
                      {citizen.firstName?.[0]}{citizen.lastName?.[0]}
                    </div>
                    <div>
                      <h3 style={{ margin: 0, marginBottom: '2px' }}>
                        {citizen.firstName} {citizen.lastName}
                      </h3>
                      <div style={{ fontSize: '12px', color: '#999' }}>
                        ID: {citizen.citizenId}
                      </div>
                    </div>
                  </div>

                  {citizen.email && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', color: '#666' }}>
                      <Mail size={16} />
                      <span style={{ fontSize: '14px' }}>{citizen.email}</span>
                    </div>
                  )}

                  {citizen.phone && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', color: '#666' }}>
                      <Phone size={16} />
                      <span style={{ fontSize: '14px' }}>{citizen.phone}</span>
                    </div>
                  )}

                  {citizen.address && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#666' }}>
                      <MapPin size={16} />
                      <span style={{ fontSize: '14px' }}>{citizen.address}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )
        )}

        {activeTab === 'events' && (
          events.length === 0 ? (
            <div className="empty-state">
              <Calendar size={64} />
              <p>No events scheduled.</p>
            </div>
          ) : (
            <div>
              {events.map(event => (
                <div key={event.eventId} className="list-item" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '8px' }}>
                    <h3 style={{ margin: 0 }}>{event.title}</h3>
                    {event.category && (
                      <span className="badge badge-info">{event.category}</span>
                    )}
                  </div>
                  {event.description && (
                    <p style={{ color: '#666', marginBottom: '8px', fontSize: '14px' }}>
                      {event.description}
                    </p>
                  )}
                  <div style={{ display: 'flex', gap: '16px', fontSize: '14px', color: '#999' }}>
                    {event.date && <span>📅 {new Date(event.date).toLocaleDateString()}</span>}
                    {event.location && <span>📍 {event.location}</span>}
                  </div>
                </div>
              ))}
            </div>
          )
        )}
      </div>
    </div>
  )
}

export default Citizens
