# SOAP & gRPC Services Fix Summary

## Problem
Both Air Quality (SOAP) and Alerts (gRPC) services are failing with status 500 in the web UI.

## Root Causes

### 1. SOAP Service (Air Quality)
- **Issue**: SOAP client methods need proper path navigation
- **Fix Applied**: Updated routes to use `client.AirQualityService.AirQualityPort.methodName()`
- **Location**: `api-gateway/src/routes/air-quality.js`
- **Status**: ✅ Fixed - restart API Gateway to apply

### 2. gRPC Service (Alerts)
- **Issue**: API Gateway can't find proto file
- **Fix Applied**: Updated proto path from `../../proto/alerts.proto` to `../../../proto/alerts.proto`
- **Location**: `api-gateway/src/routes/alerts.js`
- **Data**: Service uses MongoDB (already initialized)
- **Status**: ✅ Fixed - restart API Gateway to apply

### 3. Frontend API Layer
- **Issue**: Frontend not sending correct payload format
- **Fix Applied**: 
  - `alertsAPI.createAlert` now maps `category` → `alert_type`
  - Alert component reads `alert_id`, `alert_type`, `timestamp` (snake_case from gRPC)
- **Status**: ✅ Fixed - auto-reloaded by Vite

## Quick Restart Steps

**Option 1: Restart Just API Gateway**
```powershell
# Find and stop Gateway
Get-NetTCPConnection -LocalPort 3000 | ForEach-Object { Stop-Process -Id $_.OwningProcess -Force }

# Restart
cd "c:\Users\khlif\OneDrive\Bureau\smart-city-platform\api-gateway"
npm start
```

**Option 2: Restart All Services**
```powershell
# Stop all
Get-Process node | Stop-Process -Force

# Start script (opens 7 windows)
cd "c:\Users\khlif\OneDrive\Bureau\smart-city-platform"
$p = (Get-Location).Path
Start-Process powershell -Args "-NoExit -Command cd '$p\services\mobility-service'; npm start"
Start-Process powershell -Args "-NoExit -Command cd '$p\services\air-quality-service'; npm start"
Start-Process powershell -Args "-NoExit -Command cd '$p\services\alerts-service'; npm start"
Start-Process powershell -Args "-NoExit -Command cd '$p\services\citizen-service'; npm start"
Start-Sleep 3
Start-Process powershell -Args "-NoExit -Command cd '$p\api-gateway'; npm start"
Start-Process powershell -Args "-NoExit -Command cd '$p\orchestrator'; npm start"
Start-Process powershell -Args "-NoExit -Command cd '$p\web-client'; npm run dev"
```

## Testing After Restart

### Test SOAP (Air Quality)
```powershell
# Get all zones
Invoke-RestMethod http://localhost:3000/api/air-quality/all

# Get specific zone AQI
Invoke-RestMethod http://localhost:3000/api/air-quality/aqi/ZONE_DT

# Update zone
$update = @{ zoneId='ZONE_DT'; aqiIndex=70; pm25=30; pm10=50; o3=40; no2=30; so2=15; co=1 } | ConvertTo-Json
Invoke-RestMethod -Uri http://localhost:3000/api/air-quality/update -Method Post -Body $update -ContentType 'application/json'
```

### Test gRPC (Alerts)
```powershell
# List alerts
Invoke-RestMethod http://localhost:3000/api/alerts

# Create alert
$alert = @{ title='Test Alert'; description='Testing gRPC'; severity='MEDIUM'; category='GENERAL' } | ConvertTo-Json
Invoke-RestMethod -Uri http://localhost:3000/api/alerts/create -Method Post -Body $alert -ContentType 'application/json'
```

### Test in Browser
1. Open http://localhost:3006
2. Click **Air Quality** tab - should show zones list
3. Click **Alerts** tab - should show empty state or active alerts
4. Fill form and create an alert - should appear in list

## Files Modified
1. `api-gateway/src/routes/air-quality.js` - SOAP method paths + logging
2. `api-gateway/src/routes/alerts.js` - Proto file path
3. `web-client/src/api.js` - Alert payload mapping
4. `web-client/src/components/Alerts.jsx` - Snake_case field names

## Notes
- Air Quality service needs seeded data: `curl.exe -X POST http://localhost:3003/seed`
- Alerts service uses MongoDB (same as Mobility/Citizen)
- WSDL available at: http://localhost:3003/air-quality-service?wsdl
- Proto file at: `proto/alerts.proto` (repository root)
