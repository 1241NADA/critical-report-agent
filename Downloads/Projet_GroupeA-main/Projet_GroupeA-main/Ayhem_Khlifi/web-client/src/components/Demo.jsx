import { useState } from 'react'
import { mobilityAPI, citizenAPI, orchestratorAPI } from '../api'
import { Bus, Users, Activity, Zap, CheckCircle, AlertCircle } from 'lucide-react'

function Demo() {
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // Demo 1: Add a new vehicle (REST API - Mobility Service)
  const handleAddVehicle = async () => {
    setLoading(true)
    setError(null)
    try {
      const newVehicle = {
        vehicleId: `BUS-${Date.now()}`,
        type: 'bus',
        line: 'Demo Route',
        status: 'active',
        currentLocation: {
          latitude: 40.7580,
          longitude: -73.9855,
          address: 'Times Square, NYC'
        },
        capacity: {
          total: 60,
          occupied: 15
        },
        nextStop: {
          stopId: 'STOP-DEMO',
          name: 'Demo Stop',
          estimatedArrival: new Date(Date.now() + 10 * 60000)
        }
      }
      
      const response = await mobilityAPI.createVehicle(newVehicle)
      setResult({
        title: '✅ Vehicle Added Successfully!',
        subtitle: 'REST API - Mobility Service (Port 3002)',
        data: response.data,
        message: `New bus "${newVehicle.vehicleId}" has been deployed on Demo Route. Check the Vehicles tab to see it!`
      })
    } catch (err) {
      setError('Failed to add vehicle: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  // Demo 2: Report a citizen issue (GraphQL Mutation - Citizen Service)
  const handleReportIssue = async () => {
    setLoading(true)
    setError(null)
    try {
      const citizenId = `CITIZEN-${Date.now()}`
      const mutation = `
        mutation {
          createCitizen(input: {
            citizenId: "${citizenId}"
            firstName: "Demo"
            lastName: "User"
            email: "demo${Date.now()}@smartcity.com"
            phone: "+1-555-0123"
            location: {
              latitude: 40.7128
              longitude: -74.0060
              address: "City Hall, NYC"
              zone: "Downtown"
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
            location {
              address
              zone
            }
          }
        }
      `
      
      const response = await citizenAPI.query(mutation)
      setResult({
        title: '✅ Citizen Registered Successfully!',
        subtitle: 'GraphQL API - Citizen Service (Port 3005)',
        data: response.data.data,
        message: `New citizen "${citizenId}" has been registered in the system. They can now access city services!`
      })
    } catch (err) {
      setError('Failed to register citizen: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  // Demo 3: Request City Insights (Orchestrator Workflow)
  const handleCityInsights = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await orchestratorAPI.cityInsights()
      setResult({
        title: '✅ City Insights Generated!',
        subtitle: 'Multi-Service Orchestration (Port 3001)',
        data: response.data,
        message: 'The orchestrator coordinated multiple services to generate comprehensive city insights!'
      })
    } catch (err) {
      setError('Failed to get city insights: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  // Demo 4: Emergency Coordination (Orchestrator Workflow)
  const handleEmergencyCoordination = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await orchestratorAPI.emergencyCoordination()
      setResult({
        title: '✅ Emergency Response Coordinated!',
        subtitle: 'Multi-Service Orchestration (Port 3001)',
        data: response.data,
        message: 'Emergency services coordinated across mobility, alerts, and citizen services!'
      })
    } catch (err) {
      setError('Failed to coordinate emergency: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <div className="card">
        <h2>🎯 Live Service Demonstrations</h2>
        <p style={{ color: '#666', marginBottom: '24px' }}>
          Click any button below to interact with the microservices. Each demo shows a different protocol and service integration.
        </p>

        <div className="grid grid-2">
          {/* Demo 1: REST API */}
          <div className="demo-card" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
            <Bus size={40} color="white" style={{ marginBottom: '12px' }} />
            <h3 style={{ color: 'white', marginBottom: '8px' }}>Add New Vehicle</h3>
            <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '14px', marginBottom: '16px' }}>
              REST API - Mobility Service
            </p>
            <button 
              className="button-white" 
              onClick={handleAddVehicle}
              disabled={loading}
            >
              {loading ? 'Adding...' : 'Deploy New Bus'}
            </button>
          </div>

          {/* Demo 2: GraphQL */}
          <div className="demo-card" style={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' }}>
            <Users size={40} color="white" style={{ marginBottom: '12px' }} />
            <h3 style={{ color: 'white', marginBottom: '8px' }}>Register Citizen</h3>
            <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '14px', marginBottom: '16px' }}>
              GraphQL API - Citizen Service
            </p>
            <button 
              className="button-white" 
              onClick={handleReportIssue}
              disabled={loading}
            >
              {loading ? 'Registering...' : 'Register New Citizen'}
            </button>
          </div>

          {/* Demo 3: Orchestrator Workflow */}
          <div className="demo-card" style={{ background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' }}>
            <Activity size={40} color="white" style={{ marginBottom: '12px' }} />
            <h3 style={{ color: 'white', marginBottom: '8px' }}>City Insights</h3>
            <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '14px', marginBottom: '16px' }}>
              Orchestrator - Multi-Service Workflow
            </p>
            <button 
              className="button-white" 
              onClick={handleCityInsights}
              disabled={loading}
            >
              {loading ? 'Generating...' : 'Generate Insights'}
            </button>
          </div>

          {/* Demo 4: Emergency Coordination */}
          <div className="demo-card" style={{ background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)' }}>
            <Zap size={40} color="white" style={{ marginBottom: '12px' }} />
            <h3 style={{ color: 'white', marginBottom: '8px' }}>Emergency Alert</h3>
            <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '14px', marginBottom: '16px' }}>
              Orchestrator - Emergency Coordination
            </p>
            <button 
              className="button-white" 
              onClick={handleEmergencyCoordination}
              disabled={loading}
            >
              {loading ? 'Coordinating...' : 'Trigger Emergency'}
            </button>
          </div>
        </div>
      </div>

      {/* Error Display */}
      {error && (
        <div className="card" style={{ background: '#fee2e2', borderLeft: '4px solid #dc2626' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
            <AlertCircle size={24} color="#dc2626" />
            <div>
              <h3 style={{ color: '#dc2626', marginBottom: '8px' }}>Error</h3>
              <p style={{ color: '#991b1b' }}>{error}</p>
            </div>
          </div>
        </div>
      )}

      {/* Result Display */}
      {result && (
        <div className="card" style={{ background: '#d1fae5', borderLeft: '4px solid #059669' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
            <CheckCircle size={24} color="#059669" />
            <div style={{ flex: 1 }}>
              <h3 style={{ color: '#059669', marginBottom: '4px' }}>{result.title}</h3>
              <p style={{ color: '#047857', fontSize: '14px', marginBottom: '12px' }}>{result.subtitle}</p>
              <p style={{ color: '#065f46', marginBottom: '16px' }}>{result.message}</p>
              
              <div style={{ 
                background: 'white', 
                padding: '16px', 
                borderRadius: '8px',
                maxHeight: '400px',
                overflow: 'auto'
              }}>
                <pre style={{ 
                  margin: 0, 
                  fontSize: '12px', 
                  color: '#333',
                  whiteSpace: 'pre-wrap',
                  wordBreak: 'break-word'
                }}>
                  {JSON.stringify(result.data, null, 2)}
                </pre>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Architecture Explanation */}
      <div className="card">
        <h2>🏗️ Architecture Overview</h2>
        <div className="grid grid-2" style={{ gap: '16px' }}>
          <div style={{ padding: '16px', background: '#f9fafb', borderRadius: '8px' }}>
            <h4 style={{ marginBottom: '8px', color: '#667eea' }}>REST API</h4>
            <p style={{ fontSize: '14px', color: '#666', lineHeight: '1.6' }}>
              <strong>Mobility Service</strong> exposes RESTful endpoints for vehicle management, 
              schedules, and traffic data. Standard HTTP methods (GET, POST, PUT, DELETE).
            </p>
          </div>

          <div style={{ padding: '16px', background: '#f9fafb', borderRadius: '8px' }}>
            <h4 style={{ marginBottom: '8px', color: '#f5576c' }}>GraphQL API</h4>
            <p style={{ fontSize: '14px', color: '#666', lineHeight: '1.6' }}>
              <strong>Citizen Service</strong> uses Apollo Server for flexible queries and mutations. 
              Clients request exactly the data they need.
            </p>
          </div>

          <div style={{ padding: '16px', background: '#f9fafb', borderRadius: '8px' }}>
            <h4 style={{ marginBottom: '8px', color: '#00f2fe' }}>Service Orchestration</h4>
            <p style={{ fontSize: '14px', color: '#666', lineHeight: '1.6' }}>
              <strong>Orchestrator</strong> coordinates multiple services to execute complex workflows 
              like emergency response and city-wide insights.
            </p>
          </div>

          <div style={{ padding: '16px', background: '#f9fafb', borderRadius: '8px' }}>
            <h4 style={{ marginBottom: '8px', color: '#fee140' }}>API Gateway</h4>
            <p style={{ fontSize: '14px', color: '#666', lineHeight: '1.6' }}>
              <strong>Gateway</strong> provides unified entry point, handles protocol translation 
              (REST, SOAP, gRPC), and routes requests to appropriate services.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Demo
