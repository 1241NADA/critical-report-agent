import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000';
const ORCHESTRATOR_URL = 'http://localhost:3001';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

export const mobilityAPI = {
  getVehicles: () => api.get('/api/mobility/vehicles'),
  getVehicle: (id) => api.get(`/api/mobility/vehicles/${id}`),
  createVehicle: (data) => api.post('/api/mobility/vehicles', data),
  
  getSchedules: () => api.get('/api/mobility/schedules'),
  getSchedule: (id) => api.get(`/api/mobility/schedules/${id}`),
  
  getTraffic: () => api.get('/api/mobility/traffic'),
  getTrafficByZone: (zone) => api.get(`/api/mobility/traffic/${zone}`),
  
  seed: () => api.post('/api/mobility/seed'),
};

export const citizenAPI = {
  query: (query) => api.post('/api/citizen/graphql', { query }),
  
  getCitizens: () => api.post('/api/citizen/graphql', {
    query: '{ citizens { citizenId firstName lastName email phone address } }'
  }),
  
  getEvents: () => api.post('/api/citizen/graphql', {
    query: '{ events { eventId title description date location category } }'
  }),
  
  getServices: () => api.post('/api/citizen/graphql', {
    query: '{ services { serviceId name description category contact location } }'
  }),
};

export const orchestratorAPI = {
  getWorkflows: () => axios.get(`${ORCHESTRATOR_URL}/workflows`),
  
  airQualityRecommendation: (zoneId) => axios.post(
    `${ORCHESTRATOR_URL}/workflows/air-quality-recommendation`,
    { zoneId }
  ),
  
  emergencyCoordination: () => axios.get(
    `${ORCHESTRATOR_URL}/workflows/emergency-coordination`
  ),
  
  cityInsights: () => axios.get(
    `${ORCHESTRATOR_URL}/workflows/city-insights`
  ),
};

export const airQualityAPI = {
  getAllZones: () => api.get('/api/air-quality/all'),
  getAQI: (zoneId) => api.get(`/api/air-quality/aqi/${zoneId}`),
  getPollutants: (zoneId) => api.get(`/api/air-quality/pollutants/${zoneId}`),
  compareZones: (zone1, zone2) => api.get('/api/air-quality/compare', {
    params: { zone1, zone2 }
  }),
  updateZone: (payload) => api.post('/api/air-quality/update', payload),
};

export const alertsAPI = {
  getActiveAlerts: (limit = 50) => api.get('/api/alerts', { params: { limit } }),
  getAlertsByType: (type, status) => api.get(`/api/alerts/type/${type}`, {
    params: status ? { status } : {},
  }),
  getAlert: (id) => api.get(`/api/alerts/${id}`),
  createAlert: ({ title, description, severity, category, location, latitude, longitude, affectedZones }) => {
    const payload = {
      title,
      description,
      severity,
      alert_type: category || 'GENERAL',
      location: location || 'N/A',
      latitude: typeof latitude === 'number' ? latitude : undefined,
      longitude: typeof longitude === 'number' ? longitude : undefined,
      affected_zones: affectedZones || [],
    }
    return api.post('/api/alerts/create', payload)
  },
  updateAlertStatus: (id, status, description) => api.put(`/api/alerts/${id}/status`, {
    status,
    description,
  }),
};

export const healthAPI = {
  gateway: () => api.get('/health'),
  orchestrator: () => axios.get(`${ORCHESTRATOR_URL}/health`),
  mobility: () => axios.get('http://localhost:3002/health'),
  citizen: () => axios.get('http://localhost:3005/health'),
};

export default api;
