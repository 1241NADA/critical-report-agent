# Smart City Platform - Local Development Setup

## ✅ Installation Complete!

All Node.js dependencies have been installed for:
- API Gateway (Port 3000)
- Orchestrator (Port 3001)
- Mobility Service (Port 3002)
- Air Quality Service (Port 3003)
- Alerts Service (Port 3004)
- Citizen Service (Port 3005)

## 📋 Database Requirements

This project needs three databases running locally:

### Option A: Install Databases Locally (Recommended for Development)

#### 1. MongoDB (for Mobility & Citizen Services)
**Download:** https://www.mongodb.com/try/download/community

After installation, start MongoDB:
```powershell
# If installed as a service, it should auto-start
# Or manually start:
mongod --dbpath C:\data\db
```

Verify MongoDB is running:
```powershell
mongosh
# Should connect without errors
```

#### 2. MySQL (for Air Quality Service)
**Download:** https://dev.mysql.com/downloads/installer/

After installation:
```powershell
# Login to MySQL
mysql -u root -p

# Create the database
CREATE DATABASE air_quality_db;
exit;
```

#### 3. PostgreSQL (for Alerts Service)
**Download:** https://www.postgresql.org/download/windows/

After installation:
```powershell
# Login to PostgreSQL (password: postgres)
psql -U postgres

# Create the database
CREATE DATABASE alerts_db;
\q
```

### Option B: Use Cloud Databases (Easier Setup)

#### MongoDB Atlas (Free Tier)
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Get connection string, update `.env` files in:
   - `services/mobility-service/.env`
   - `services/citizen-service/.env`
   
   Replace:
   ```
   MONGODB_URI=mongodb://localhost:27017/mobility_db
   ```
   With your Atlas connection string:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/mobility_db
   ```

#### MySQL/PostgreSQL Cloud Options
- **PlanetScale** (MySQL): https://planetscale.com/
- **ElephantSQL** (PostgreSQL): https://www.elephantsql.com/
- **Railway.app** (Both): https://railway.app/

Update the respective `.env` files with cloud credentials.

## 🚀 Running the Services

### Quick Start (Run All Services)

Open **6 separate PowerShell terminals** and run each command:

**Terminal 1 - Mobility Service:**
```powershell
cd C:\Users\khlif\OneDrive\Bureau\smart-city-platform\services\mobility-service
npm start
```

**Terminal 2 - Air Quality Service:**
```powershell
cd C:\Users\khlif\OneDrive\Bureau\smart-city-platform\services\air-quality-service
npm start
```

**Terminal 3 - Alerts Service:**
```powershell
cd C:\Users\khlif\OneDrive\Bureau\smart-city-platform\services\alerts-service
npm start
```

**Terminal 4 - Citizen Service:**
```powershell
cd C:\Users\khlif\OneDrive\Bureau\smart-city-platform\services\citizen-service
npm start
```

**Terminal 5 - API Gateway:**
```powershell
cd C:\Users\khlif\OneDrive\Bureau\smart-city-platform\api-gateway
npm start
```

**Terminal 6 - Orchestrator:**
```powershell
cd C:\Users\khlif\OneDrive\Bureau\smart-city-platform\orchestrator
npm start
```

### Alternative: Use Nodemon for Auto-Reload (Development)

Replace `npm start` with `npm run dev` in each terminal for hot-reload during development.

## 🧪 Testing the System

### 1. Health Checks

After all services start, verify they're running:

```powershell
# Test each service
Invoke-RestMethod http://localhost:3000/health  # API Gateway
Invoke-RestMethod http://localhost:3001/health  # Orchestrator
Invoke-RestMethod http://localhost:3002/health  # Mobility
Invoke-RestMethod http://localhost:3003/health  # Air Quality
Invoke-RestMethod http://localhost:3004/health  # Alerts (might fail - gRPC)
Invoke-RestMethod http://localhost:3005/health  # Citizen
```

### 2. Seed Sample Data

```powershell
# Add sample vehicles, schedules, traffic data
Invoke-RestMethod -Uri http://localhost:3002/seed -Method Post

# Add sample air quality readings
Invoke-RestMethod -Uri http://localhost:3003/seed -Method Post
```

### 3. Test API Endpoints

#### Get Vehicles (REST)
```powershell
Invoke-RestMethod http://localhost:3000/api/mobility/vehicles
```

#### Create a Vehicle
```powershell
$body = @{
    vehicleId = "BUS_001"
    type = "bus"
    line = "Route 5"
    currentLocation = @{
        latitude = 40.7128
        longitude = -74.0060
        address = "Downtown"
    }
    capacity = @{
        total = 50
        occupied = 30
    }
} | ConvertTo-Json

Invoke-RestMethod -Uri http://localhost:3000/api/mobility/vehicles -Method Post -Body $body -ContentType "application/json"
```

#### Get Air Quality (SOAP via Gateway)
```powershell
Invoke-RestMethod -Uri http://localhost:3000/api/air-quality/aqi/ZONE_DT -Method Post
```

#### Create Alert (gRPC via Gateway)
```powershell
$alert = @{
    alert_type = "fire"
    severity = "high"
    title = "Fire Alert"
    description = "Fire detected in downtown"
    location = "Downtown"
    latitude = 40.7128
    longitude = -74.0060
    affected_zones = @("ZONE_DT")
} | ConvertTo-Json

Invoke-RestMethod -Uri http://localhost:3000/api/alerts/create -Method Post -Body $alert -ContentType "application/json"
```

#### Query Citizens (GraphQL)
```powershell
$query = @{
    query = "{ citizens { citizenId firstName lastName } }"
} | ConvertTo-Json

Invoke-RestMethod -Uri http://localhost:3000/api/citizen/graphql -Method Post -Body $query -ContentType "application/json"
```

### 4. Test Orchestrator Workflows

#### Air Quality Recommendations
```powershell
$zoneRequest = @{ zoneId = "ZONE_DT" } | ConvertTo-Json
Invoke-RestMethod -Uri http://localhost:3001/workflows/air-quality-recommendation -Method Post -Body $zoneRequest -ContentType "application/json"
```

#### Emergency Coordination
```powershell
Invoke-RestMethod http://localhost:3001/workflows/emergency-coordination
```

#### City Insights
```powershell
Invoke-RestMethod http://localhost:3001/workflows/city-insights
```

## 🔧 Troubleshooting

### Database Connection Errors

**MongoDB:**
```
MongooseServerSelectionError: connect ECONNREFUSED 127.0.0.1:27017
```
**Fix:** Start MongoDB service or use cloud MongoDB (Atlas).

**MySQL:**
```
Error: connect ECONNREFUSED 127.0.0.1:3306
```
**Fix:** Start MySQL service: `net start MySQL80` (check service name in Services app).

**PostgreSQL:**
```
Error: connect ECONNREFUSED 127.0.0.1:5432
```
**Fix:** Start PostgreSQL service: `net start postgresql-x64-15` (check actual name).

### Port Already in Use

```
Error: listen EADDRINUSE: address already in use :::3002
```
**Fix:** Find and kill the process using the port:
```powershell
# Find process
Get-NetTCPConnection -LocalPort 3002 | Select-Object OwningProcess
# Kill it
Stop-Process -Id <ProcessID> -Force
```

### Service Can't Find Other Services

If API Gateway or Orchestrator can't reach microservices, verify all 4 microservices are running first before starting gateway/orchestrator.

## 📊 Service Architecture

```
API Gateway (3000) ──┬──> Mobility Service (3002) ──> MongoDB
                     ├──> Air Quality (3003) ──> MySQL
                     ├──> Alerts (3004) ──> PostgreSQL
                     └──> Citizen (3005) ──> MongoDB

Orchestrator (3001) ─┴──> (Same services as above)
```

## 🎯 Next Steps

1. **Install databases** (MongoDB, MySQL, PostgreSQL) or use cloud alternatives
2. **Start all 6 services** in separate terminals
3. **Run health checks** to verify everything is up
4. **Seed sample data** with POST requests to `/seed` endpoints
5. **Test APIs** using the PowerShell commands above
6. **Try workflows** via the Orchestrator

## 📝 Notes

- All services have auto-generated `.env` files with localhost configurations
- Vulnerability warnings during `npm install` are non-critical (mostly outdated dependencies)
- Use `npm run dev` instead of `npm start` for development with auto-reload
- GraphQL playground available at: http://localhost:3005/graphql
- Check service logs in each terminal for debugging

## 🌐 Access Points

- **API Gateway:** http://localhost:3000
- **Orchestrator:** http://localhost:3001
- **Mobility API:** http://localhost:3002
- **Air Quality API:** http://localhost:3003
- **Alerts API:** http://localhost:3004
- **GraphQL Playground:** http://localhost:3005/graphql
