# Smart City Platform - Microservices Architecture

A comprehensive smart city platform built with polyglot microservices using REST, SOAP, gRPC, and GraphQL protocols.

## Architecture Overview

\`\`\`
┌─────────────────────────────────────────────────────┐
│              Web Client (React)                     │
│         Smart City Dashboard                       │
└────────────────────┬────────────────────────────────┘
                     │
           ┌─────────▼─────────┐
           │   API Gateway     │
           │  (Express.js)     │
           │    Port 3000      │
           └────────┬──────────┘
                    │
    ┌───────────────┼───────────────┬──────────────┐
    │               │               │              │
┌───▼──────┐  ┌────▼─────┐  ┌─────▼──┐  ┌───────▼────┐
│REST      │  │ SOAP     │  │gRPC    │  │GraphQL     │
│Mobility  │  │Air Qual. │  │Alerts  │  │Citizen Svc │
│Port 3002 │  │Port 3003 │  │3004    │  │Port 3005   │
└──────────┘  └──────────┘  └────────┘  └────────────┘

Orchestrator (Port 3001) coordinates multi-service workflows
\`\`\`

## Services

### 1. **Mobility Service (REST)** - Port 3002
- Bus, train, metro scheduling
- Real-time vehicle tracking
- Traffic monitoring
- CRUD operations for transport data

**Technologies**: Express.js, MongoDB

### 2. **Air Quality Service (SOAP)** - Port 3003
- AQI index calculations
- Pollutant measurements (PM2.5, PM10, O3, NO2, SO2, CO)
- Zone comparisons
- Enterprise XML-based communication

**Technologies**: Node.js, SOAP, MySQL

### 3. **Alerts Service (gRPC)** - Port 3004
- Emergency alerts
- Public health notifications
- Real-time streaming
- Fast binary protocol

**Technologies**: Node.js, gRPC, PostgreSQL

### 4. **Citizen Services (GraphQL)** - Port 3005
- Citizen profiles
- Public services directory
- Event management
- Flexible querying

**Technologies**: Apollo Server, Express.js, MongoDB

### 5. **API Gateway** - Port 3000
- Single entry point for all clients
- Protocol translation
- Rate limiting
- Authentication & logging

### 6. **Orchestrator** - Port 3001
- Multi-service workflow coordination
- Cross-protocol service calls
- Business logic composition

## Workflows

### 1. Air Quality Recommendation Workflow
\`\`\`
GET /workflows/air-quality-recommendation
POST body: { zoneId: "ZONE_DT" }
\`\`\`
- Fetches air quality for a zone
- Identifies healthier alternative zones
- Recommends transport alternatives
- Returns consolidated recommendations

### 2. Emergency Coordination Workflow
\`\`\`
GET /workflows/emergency-coordination
\`\`\`
- Aggregates all active alerts
- Checks traffic impact zones
- Reports resource availability
- Provides emergency recommendations

### 3. City Insights Workflow
\`\`\`
GET /workflows/city-insights
\`\`\`
- Comprehensive city health report
- Air quality aggregation
- Transport efficiency analysis
- Emergency status

## Quick Start

### Prerequisites
- Docker & Docker Compose
- Node.js 18+ (for local development)

### Run with Docker Compose

\`\`\`bash
docker-compose up -d
\`\`\`

Services will be available at:
- API Gateway: http://localhost:3000
- Orchestrator: http://localhost:3001
- Mobility Service: http://localhost:3002
- Air Quality Service: http://localhost:3003
- Alerts Service: http://localhost:3004
- Citizen Service: http://localhost:3005
- Web Client: http://localhost:3006

### Seed Data

\`\`\`bash
# Add sample data to Mobility Service
curl -X POST http://localhost:3002/seed

# Add sample data to Air Quality Service
curl -X POST http://localhost:3003/seed
\`\`\`

## API Examples

### REST API (Mobility Service)
\`\`\`bash
# Get all vehicles
curl http://localhost:3000/api/mobility/vehicles

# Create a vehicle
curl -X POST http://localhost:3000/api/mobility/vehicles \
  -H "Content-Type: application/json" \
  -d '{
    "vehicleId": "BUS_001",
    "type": "bus",
    "line": "Route 5",
    "currentLocation": {
      "latitude": 40.7128,
      "longitude": -74.0060,
      "address": "Downtown"
    },
    "capacity": { "total": 50, "occupied": 30 }
  }'
\`\`\`

### SOAP API (Air Quality Service)
\`\`\`bash
# Get AQI for a zone
curl -X POST http://localhost:3000/api/air-quality/aqi/ZONE_DT

# Compare zones
curl "http://localhost:3000/api/air-quality/compare?zone1=ZONE_DT&zone2=ZONE_NORTH"
\`\`\`

### gRPC API (Alerts Service)
\`\`\`bash
# Create an alert
curl -X POST http://localhost:3000/api/alerts/create \
  -H "Content-Type: application/json" \
  -d '{
    "alert_type": "fire",
    "severity": "high",
    "title": "Fire Alert",
    "description": "Fire detected in downtown area",
    "location": "Downtown",
    "latitude": 40.7128,
    "longitude": -74.0060,
    "affected_zones": ["ZONE_DT"]
  }'
\`\`\`

### GraphQL API (Citizen Service)
\`\`\`bash
# Query citizens
curl -X POST http://localhost:3000/api/citizen/graphql \
  -H "Content-Type: application/json" \
  -d '{
    "query": "{ citizens { citizenId firstName lastName } }"
  }'

# Query events
curl -X POST http://localhost:3000/api/citizen/graphql \
  -H "Content-Type: application/json" \
  -d '{
    "query": "{ events { eventId title } }"
  }'
\`\`\`

## Orchestrator Workflows

\`\`\`bash
# Air Quality Recommendation
curl -X POST http://localhost:3001/workflows/air-quality-recommendation \
  -H "Content-Type: application/json" \
  -d '{ "zoneId": "ZONE_DT" }'

# Emergency Coordination
curl http://localhost:3001/workflows/emergency-coordination

# City Insights
curl http://localhost:3001/workflows/city-insights
\`\`\`

## Project Structure

\`\`\`
smart-city-platform/
├── docker-compose.yml
├── README.md
├── api-gateway/
│   ├── src/
│   ├── Dockerfile
│   └── package.json
├── services/
│   ├── mobility-service/
│   ├── air-quality-service/
│   ├── alerts-service/
│   └── citizen-service/
├── orchestrator/
│   ├── src/
│   ├── Dockerfile
│   └── package.json
├── web-client/
│   ├── src/
│   ├── Dockerfile
│   └── package.json
└── proto/
    └── alerts.proto
\`\`\`

## Technologies Used

- **Protocols**: REST, SOAP, gRPC, GraphQL
- **Backend**: Node.js, Express.js, Apollo Server
- **Databases**: MongoDB, MySQL, PostgreSQL
- **Containerization**: Docker, Docker Compose
- **Frontend**: React
- **Message Protocol**: Protocol Buffers (gRPC)

## Key Features

✅ Polyglot microservices architecture
✅ Multi-protocol communication (REST, SOAP, gRPC, GraphQL)
✅ API Gateway with protocol translation
✅ Workflow orchestration engine
✅ Real-time alerts with gRPC streaming
✅ SOAP enterprise integration
✅ GraphQL flexible querying
✅ Docker containerization
✅ Comprehensive API documentation
✅ Load balancing ready

## Testing

### Health Checks
\`\`\`bash
curl http://localhost:3000/health
curl http://localhost:3001/health
curl http://localhost:3002/health
curl http://localhost:3003/health
curl http://localhost:3004/health
curl http://localhost:3005/health
\`\`\`

### Available Workflows
\`\`\`bash
curl http://localhost:3001/workflows
\`\`\`

### Gateway Info
\`\`\`bash
curl http://localhost:3000/api/info
\`\`\`

## Troubleshooting

### Service Connection Issues
1. Verify all services are running: `docker ps`
2. Check service logs: `docker logs <service-name>`
3. Verify environment variables in docker-compose.yml

### Database Errors
1. Ensure databases are initialized
2. Check database credentials in .env files
3. Verify port availability

### Proto Compilation Issues
1. Ensure proto files are in correct location
2. Clear node_modules and reinstall dependencies

## Future Enhancements

- Kubernetes deployment
- Advanced authentication (OAuth2, JWT)
- Message queuing (RabbitMQ, Kafka)
- Caching layer (Redis)
- Distributed tracing (Jaeger)
- Service mesh (Istio)
- Advanced monitoring (Prometheus, Grafana)

## License

MIT
