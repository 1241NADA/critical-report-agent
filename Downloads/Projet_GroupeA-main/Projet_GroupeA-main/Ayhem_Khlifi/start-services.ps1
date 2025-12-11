# Start Smart City Services
# This starts the core services that work with just MongoDB

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Starting Smart City Platform Services" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Change to project directory
$projectRoot = $PSScriptRoot
Set-Location $projectRoot

Write-Host "Starting services (this will open new terminal windows)..." -ForegroundColor Yellow
Write-Host ""

# Start Mobility Service
Write-Host "1. Starting Mobility Service (Port 3002)..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$projectRoot\services\mobility-service'; Write-Host 'Mobility Service Starting...' -ForegroundColor Green; npm start"
Start-Sleep -Seconds 2

# Start Citizen Service
Write-Host "2. Starting Citizen Service (Port 3005)..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$projectRoot\services\citizen-service'; Write-Host 'Citizen Service Starting...' -ForegroundColor Green; npm start"
Start-Sleep -Seconds 2

# Start API Gateway
Write-Host "3. Starting API Gateway (Port 3000)..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$projectRoot\api-gateway'; Write-Host 'API Gateway Starting...' -ForegroundColor Green; npm start"
Start-Sleep -Seconds 2

# Start Orchestrator
Write-Host "4. Starting Orchestrator (Port 3001)..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$projectRoot\orchestrator'; Write-Host 'Orchestrator Starting...' -ForegroundColor Green; npm start"
Start-Sleep -Seconds 3

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "✓ All services started!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Services running on:" -ForegroundColor Yellow
Write-Host "  • API Gateway:      http://localhost:3000" -ForegroundColor White
Write-Host "  • Orchestrator:     http://localhost:3001" -ForegroundColor White
Write-Host "  • Mobility Service: http://localhost:3002" -ForegroundColor White
Write-Host "  • Citizen Service:  http://localhost:3005" -ForegroundColor White
Write-Host ""
Write-Host "Test the system:" -ForegroundColor Yellow
Write-Host "  curl.exe http://localhost:3000/health" -ForegroundColor Cyan
Write-Host "  curl.exe http://localhost:3002/api/vehicles" -ForegroundColor Cyan
Write-Host ""
Write-Host "Seed sample data:" -ForegroundColor Yellow
Write-Host "  curl.exe -X POST http://localhost:3002/seed" -ForegroundColor Cyan
Write-Host ""
Write-Host "Press any key to exit (services will keep running)..." -ForegroundColor Gray
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
