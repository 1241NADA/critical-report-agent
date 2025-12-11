import { useState, useEffect } from 'react'
import { mobilityAPI } from '../api'
import { Calendar, Clock } from 'lucide-react'

function Schedules() {
  const [schedules, setSchedules] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [bookedSchedule, setBookedSchedule] = useState(null)
  const [bookingMessage, setBookingMessage] = useState('')
  const [bookedRides, setBookedRides] = useState([])

  useEffect(() => {
    loadSchedules()
  }, [])

  const loadSchedules = async () => {
    try {
      const response = await mobilityAPI.getSchedules()
      setSchedules(response.data.data || [])
      setError(null)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleBookRide = (schedule) => {
    setBookedSchedule(schedule)
    const departure = new Date(schedule.departureTime).toLocaleTimeString()
    const arrival = new Date(schedule.arrivalTime).toLocaleTimeString()
    
    const newBooking = {
      id: Date.now(),
      line: schedule.line,
      vehicleType: schedule.vehicleType,
      departure,
      arrival,
      boardingPoint: schedule.stops[0]?.name || 'First Stop',
      timestamp: new Date().toLocaleString()
    }
    
    setBookedRides(prev => [newBooking, ...prev])
    setBookingMessage(
      `🎫 Ride booked on ${schedule.line}! Departure: ${departure}, Arrival: ${arrival}. Boarding at ${newBooking.boardingPoint}.`
    )
    setTimeout(() => {
      setBookingMessage('')
      setBookedSchedule(null)
    }, 5000)
  }

  const getTypeBadge = (type) => {
    const colors = {
      bus: 'badge-info',
      train: 'badge-success',
      metro: 'badge-warning',
    }
    return <span className={`badge ${colors[type?.toLowerCase()] || 'badge-info'}`}>{type}</span>
  }

  if (loading) return <div className="loading">Loading schedules...</div>

  return (
    <div>
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <div>
            <h2>📅 Transport Schedules ({schedules.length})</h2>
            <p style={{ color: '#666', margin: '4px 0 0 0' }}>Book rides and view route information</p>
          </div>
          <button className="button" onClick={loadSchedules}>Refresh</button>
        </div>

        {bookingMessage && (
          <div style={{ 
            background: '#d1fae5', 
            padding: '16px', 
            borderRadius: '8px', 
            marginBottom: '16px',
            color: '#065f46',
            border: '2px solid #10b981',
            fontSize: '14px',
            fontWeight: '500'
          }}>
            {bookingMessage}
          </div>
        )}

        {error && <div className="error">⚠️ {error}</div>}

        {schedules.length === 0 ? (
          <div className="empty-state">
            <Calendar size={64} />
            <p>No schedules found. Add sample data from the dashboard.</p>
          </div>
        ) : (
          <div>
            {schedules.map((schedule, index) => (
              <div key={schedule._id || index} className="list-item" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Calendar size={20} />
                    <strong style={{ fontSize: '18px' }}>{schedule.route}</strong>
                    {getTypeBadge(schedule.transportType)}
                  </div>
                  {schedule.frequency && (
                    <span className="badge badge-info">{schedule.frequency}</span>
                  )}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
                  <div>
                    <div style={{ fontSize: '12px', color: '#999', marginBottom: '4px' }}>Departure</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Clock size={16} />
                      <strong>{schedule.departureTime}</strong>
                      <span style={{ color: '#666', marginLeft: '4px' }}>{schedule.origin}</span>
                    </div>
                  </div>

                  <div>
                    <div style={{ fontSize: '12px', color: '#999', marginBottom: '4px' }}>Arrival</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Clock size={16} />
                      <strong>{schedule.arrivalTime}</strong>
                      <span style={{ color: '#666', marginLeft: '4px' }}>{schedule.destination}</span>
                    </div>
                  </div>

                  {schedule.duration && (
                    <div>
                      <div style={{ fontSize: '12px', color: '#999', marginBottom: '4px' }}>Duration</div>
                      <div style={{ fontWeight: '600' }}>{schedule.duration}</div>
                    </div>
                  )}
                </div>

                {schedule.stops && schedule.stops.length > 0 && (
                  <div style={{ marginTop: '12px', padding: '12px', background: '#f9fafb', borderRadius: '6px' }}>
                    <div style={{ fontSize: '12px', color: '#999', marginBottom: '6px' }}>
                      Stops ({schedule.stops.length})
                    </div>
                    <div style={{ fontSize: '14px', color: '#666' }}>
                      {schedule.stops.join(' → ')}
                    </div>
                  </div>
                )}

                <div style={{ marginTop: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  {schedule.status && (
                    <div style={{ fontSize: '14px' }}>
                      Status: <span className={`badge ${schedule.status === 'active' ? 'badge-success' : 'badge-warning'}`}>
                        {schedule.status}
                      </span>
                    </div>
                  )}
                  <button 
                    className="button" 
                    onClick={() => handleBookRide(schedule)}
                    disabled={bookedSchedule?._id === schedule._id}
                    style={{ 
                      padding: '8px 16px',
                      background: bookedSchedule?._id === schedule._id ? '#10b981' : '#667eea'
                    }}
                  >
                    {bookedSchedule?._id === schedule._id ? '✅ Booked!' : '🎫 Book Ride'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Booked Rides Display */}
      {bookedRides.length > 0 && (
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
            🎟️ Your Booked Rides ({bookedRides.length})
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {bookedRides.map((booking) => (
              <div key={booking.id} style={{
                padding: '16px',
                background: '#f0fdf4',
                border: '2px solid #10b981',
                borderRadius: '8px'
              }}>
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between',
                  alignItems: 'flex-start'
                }}>
                  <div>
                    <div style={{ 
                      fontSize: '18px', 
                      fontWeight: '600',
                      color: '#065f46',
                      marginBottom: '8px'
                    }}>
                      {booking.line} - {booking.vehicleType}
                    </div>
                    <div style={{ fontSize: '14px', color: '#047857', marginBottom: '4px' }}>
                      🚏 Boarding: {booking.boardingPoint}
                    </div>
                    <div style={{ fontSize: '14px', color: '#047857', marginBottom: '4px' }}>
                      ⏰ {booking.departure} → {booking.arrival}
                    </div>
                    <div style={{ 
                      fontSize: '12px', 
                      color: '#6b7280',
                      marginTop: '8px'
                    }}>
                      Booked at: {booking.timestamp}
                    </div>
                  </div>
                  <span style={{
                    fontSize: '24px',
                    background: '#10b981',
                    borderRadius: '50%',
                    width: '40px',
                    height: '40px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>✅</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default Schedules
