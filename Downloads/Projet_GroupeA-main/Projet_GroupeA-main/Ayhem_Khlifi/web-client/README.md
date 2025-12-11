# Smart City Platform - Web Client

React-based dashboard for the Smart City Platform microservices.

## Features

- 📊 **Dashboard** - System overview with real-time stats
- 🚗 **Vehicles** - Track buses, trains, and metros
- 🚦 **Traffic** - Real-time traffic monitoring
- 📅 **Schedules** - Transport schedules and routes
- 👥 **Citizens** - Citizen profiles and events (GraphQL)
- 🔄 **Workflows** - Multi-service orchestration

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The app will open at http://localhost:3006

## Requirements

Make sure these services are running:
- API Gateway (Port 3000)
- Orchestrator (Port 3001)
- Mobility Service (Port 3002)
- Citizen Service (Port 3005)

## Build for Production

```bash
npm run build
npm run preview
```

## Technology Stack

- React 18
- Vite (Fast build tool)
- Axios (HTTP client)
- React Router (Navigation)
- Lucide React (Icons)
- Recharts (Charts - ready to use)
