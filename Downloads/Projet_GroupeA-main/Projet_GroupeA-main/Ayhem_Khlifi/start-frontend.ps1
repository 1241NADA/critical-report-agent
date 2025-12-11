# Start Frontend - Smart City Platform

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Starting Smart City Web Dashboard" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

cd web-client

Write-Host "Starting React development server..." -ForegroundColor Yellow
Write-Host "Dashboard will open at: http://localhost:3006" -ForegroundColor Green
Write-Host ""

npm run dev
