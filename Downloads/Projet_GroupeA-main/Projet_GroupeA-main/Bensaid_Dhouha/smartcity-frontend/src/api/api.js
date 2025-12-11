import axios from 'axios'

// Utilise la variable VITE_API_URL pour Vite
const BASE = import.meta.env.VITE_API_URL || 'http://localhost:9999/gateway'

const api = axios.create({
  baseURL: BASE,
  timeout: 8000,
})

// Transport REST
export const getLines = () => api.get('/transport/lines').then(r => r.data)
export const getLineSchedule = (lineId) => api.get(`/transport/lines/${lineId}/schedule`).then(r => r.data)
export const getTraffic = () => api.get('/transport/traffic').then(r => r.data)

// Air SOAP (gateway transforme vers SOAP)
export const getAQI = (zone) => api.get(`/air/aqi`, { params: { zone } }).then(r => r.data)
export const getPollutants = (zone) => api.get(`/air/pollutants`, { params: { zone } }).then(r => r.data)
export const compareZones = (z1, z2) => api.get(`/air/compare`, { params: { zone1: z1, zone2: z2 } }).then(r => r.data)

// GraphQL
export const graphqlQuery = (query, variables = {}) => api.post('/urban/graphql', { query, variables }).then(r => r.data)

// Emergency gRPC
export const triggerEmergency = (payload) => api.post('/emergency/trigger', payload).then(r => r.data)
export const getEmergencies = () => api.get('/emergency/list').then(r => r.data)

// Orchestrator
export const planTrip = (payload) => api.post('/orchestrate/trip', payload).then(r => r.data)

export default api
