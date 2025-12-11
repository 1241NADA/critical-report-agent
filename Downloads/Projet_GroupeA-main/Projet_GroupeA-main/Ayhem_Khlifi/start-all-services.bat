@echo off
echo ===================================
echo Smart City Platform - Service Launcher
echo ===================================
echo.
echo This script will open 6 PowerShell windows to run all services.
echo Make sure databases (MongoDB, MySQL, PostgreSQL) are running first!
echo.
pause

echo Starting Mobility Service...
start "Mobility Service" powershell -NoExit -Command "cd '%~dp0services\mobility-service'; npm start"
timeout /t 2

echo Starting Air Quality Service...
start "Air Quality Service" powershell -NoExit -Command "cd '%~dp0services\air-quality-service'; npm start"
timeout /t 2

echo Starting Alerts Service...
start "Alerts Service" powershell -NoExit -Command "cd '%~dp0services\alerts-service'; npm start"
timeout /t 2

echo Starting Citizen Service...
start "Citizen Service" powershell -NoExit -Command "cd '%~dp0services\citizen-service'; npm start"
timeout /t 2

echo Starting API Gateway...
start "API Gateway" powershell -NoExit -Command "cd '%~dp0api-gateway'; npm start"
timeout /t 2

echo Starting Orchestrator...
start "Orchestrator" powershell -NoExit -Command "cd '%~dp0orchestrator'; npm start"

echo.
echo ===================================
echo All services launched!
echo ===================================
echo.
echo Access points:
echo - API Gateway: http://localhost:3000
echo - Orchestrator: http://localhost:3001
echo - GraphQL Playground: http://localhost:3005/graphql
echo.
echo Check each PowerShell window for service status.
echo.
pause
