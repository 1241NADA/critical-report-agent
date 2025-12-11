# Quick Test Script for Smart City Platform
# This tests the services that are currently running

Write-Host "================================" -ForegroundColor Cyan
Write-Host "Smart City Platform - Quick Test" -ForegroundColor Cyan
Write-Host "================================" -ForegroundColor Cyan
Write-Host ""

# Test Mobility Service
Write-Host "Testing Mobility Service (Port 3002)..." -ForegroundColor Yellow
try {
    $response = Invoke-RestMethod -Uri "http://localhost:3002/health" -Method Get -ErrorAction Stop
    Write-Host "✓ Mobility Service is running!" -ForegroundColor Green
    $response | ConvertTo-Json
} catch {
    Write-Host "✗ Mobility Service not responding" -ForegroundColor Red
    Write-Host $_.Exception.Message -ForegroundColor Red
}

Write-Host ""

# Test API Gateway
Write-Host "Testing API Gateway (Port 3000)..." -ForegroundColor Yellow
try {
    $response = Invoke-RestMethod -Uri "http://localhost:3000/health" -Method Get -ErrorAction Stop
    Write-Host "✓ API Gateway is running!" -ForegroundColor Green
    $response | ConvertTo-Json
} catch {
    Write-Host "✗ API Gateway not responding" -ForegroundColor Red
    Write-Host $_.Exception.Message -ForegroundColor Red
}

Write-Host ""

# Test getting vehicles through gateway
Write-Host "Testing Mobility API through Gateway..." -ForegroundColor Yellow
try {
    $response = Invoke-RestMethod -Uri "http://localhost:3000/api/mobility/vehicles" -Method Get -ErrorAction Stop
    Write-Host "✓ Can fetch vehicles through gateway!" -ForegroundColor Green
    Write-Host "Found $($response.length) vehicles" -ForegroundColor Green
} catch {
    Write-Host "✗ Cannot fetch vehicles" -ForegroundColor Red
    Write-Host $_.Exception.Message -ForegroundColor Red
}

Write-Host ""
Write-Host "================================" -ForegroundColor Cyan
Write-Host "Test Complete" -ForegroundColor Cyan
Write-Host "================================" -ForegroundColor Cyan
