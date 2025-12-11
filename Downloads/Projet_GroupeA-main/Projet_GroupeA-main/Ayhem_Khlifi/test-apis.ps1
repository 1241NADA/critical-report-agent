# Test Smart City Platform APIs
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Smart City Platform - API Tests" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Wait a moment for services to be ready
Write-Host "Waiting for services to start..." -ForegroundColor Yellow
Start-Sleep -Seconds 3
Write-Host ""

# Test 1: Health Checks
Write-Host "=== HEALTH CHECKS ===" -ForegroundColor Magenta
Write-Host ""

Write-Host "Testing API Gateway..." -ForegroundColor Yellow
try {
    $response = Invoke-RestMethod -Uri "http://localhost:3000/health" -Method Get -ErrorAction Stop
    Write-Host "✓ API Gateway: " -ForegroundColor Green -NoNewline
    Write-Host $response.status -ForegroundColor White
} catch {
    Write-Host "✗ API Gateway not responding" -ForegroundColor Red
}

Write-Host "Testing Orchestrator..." -ForegroundColor Yellow
try {
    $response = Invoke-RestMethod -Uri "http://localhost:3001/health" -Method Get -ErrorAction Stop
    Write-Host "✓ Orchestrator: " -ForegroundColor Green -NoNewline
    Write-Host $response.status -ForegroundColor White
} catch {
    Write-Host "✗ Orchestrator not responding" -ForegroundColor Red
}

Write-Host "Testing Mobility Service..." -ForegroundColor Yellow
try {
    $response = Invoke-RestMethod -Uri "http://localhost:3002/health" -Method Get -ErrorAction Stop
    Write-Host "✓ Mobility Service: " -ForegroundColor Green -NoNewline
    Write-Host $response.status -ForegroundColor White
} catch {
    Write-Host "✗ Mobility Service not responding" -ForegroundColor Red
}

Write-Host "Testing Citizen Service..." -ForegroundColor Yellow
try {
    $response = Invoke-RestMethod -Uri "http://localhost:3005/health" -Method Get -ErrorAction Stop
    Write-Host "✓ Citizen Service: " -ForegroundColor Green -NoNewline
    Write-Host $response.status -ForegroundColor White
} catch {
    Write-Host "✗ Citizen Service not responding" -ForegroundColor Red
}

Write-Host ""
Write-Host "=== SEEDING SAMPLE DATA ===" -ForegroundColor Magenta
Write-Host ""

Write-Host "Adding sample vehicles and schedules..." -ForegroundColor Yellow
try {
    $response = Invoke-RestMethod -Uri "http://localhost:3002/seed" -Method Post -ErrorAction Stop
    Write-Host "✓ Sample data added successfully!" -ForegroundColor Green
    Write-Host "  Message: $($response.message)" -ForegroundColor White
} catch {
    Write-Host "✗ Failed to seed data: $($_.Exception.Message)" -ForegroundColor Red
}

Write-Host ""
Write-Host "=== TESTING MOBILITY API ===" -ForegroundColor Magenta
Write-Host ""

Write-Host "Fetching all vehicles..." -ForegroundColor Yellow
try {
    $vehicles = Invoke-RestMethod -Uri "http://localhost:3002/api/vehicles" -Method Get -ErrorAction Stop
    Write-Host "✓ Found $($vehicles.Count) vehicles" -ForegroundColor Green
    if ($vehicles.Count -gt 0) {
        $vehicles | Select-Object -First 3 | ForEach-Object {
            Write-Host "  • $($_.vehicleId): $($_.type) - $($_.line)" -ForegroundColor White
        }
    }
} catch {
    Write-Host "✗ Failed to fetch vehicles: $($_.Exception.Message)" -ForegroundColor Red
}

Write-Host ""
Write-Host "Fetching all schedules..." -ForegroundColor Yellow
try {
    $schedules = Invoke-RestMethod -Uri "http://localhost:3002/api/schedules" -Method Get -ErrorAction Stop
    Write-Host "✓ Found $($schedules.Count) schedules" -ForegroundColor Green
    if ($schedules.Count -gt 0) {
        $schedules | Select-Object -First 3 | ForEach-Object {
            Write-Host "  • Route $($_.route): $($_.departureTime) → $($_.arrivalTime)" -ForegroundColor White
        }
    }
} catch {
    Write-Host "✗ Failed to fetch schedules: $($_.Exception.Message)" -ForegroundColor Red
}

Write-Host ""
Write-Host "Fetching traffic data..." -ForegroundColor Yellow
try {
    $traffic = Invoke-RestMethod -Uri "http://localhost:3002/api/traffic" -Method Get -ErrorAction Stop
    Write-Host "✓ Found $($traffic.Count) traffic zones" -ForegroundColor Green
    if ($traffic.Count -gt 0) {
        $traffic | Select-Object -First 3 | ForEach-Object {
            Write-Host "  • $($_.zone): $($_.status) - $($_.vehicleCount) vehicles" -ForegroundColor White
        }
    }
} catch {
    Write-Host "✗ Failed to fetch traffic: $($_.Exception.Message)" -ForegroundColor Red
}

Write-Host ""
Write-Host "=== TESTING VIA API GATEWAY ===" -ForegroundColor Magenta
Write-Host ""

Write-Host "Getting vehicles through API Gateway..." -ForegroundColor Yellow
try {
    $vehicles = Invoke-RestMethod -Uri "http://localhost:3000/api/mobility/vehicles" -Method Get -ErrorAction Stop
    Write-Host "✓ API Gateway routing works! Found $($vehicles.Count) vehicles" -ForegroundColor Green
} catch {
    Write-Host "✗ API Gateway routing failed: $($_.Exception.Message)" -ForegroundColor Red
}

Write-Host ""
Write-Host "=== TESTING GRAPHQL (CITIZEN SERVICE) ===" -ForegroundColor Magenta
Write-Host ""

Write-Host "Querying citizens via GraphQL..." -ForegroundColor Yellow
try {
    $graphqlQuery = @{
        query = "{ citizens { citizenId firstName lastName email } }"
    } | ConvertTo-Json
    
    $response = Invoke-RestMethod -Uri "http://localhost:3005/graphql" -Method Post -Body $graphqlQuery -ContentType "application/json" -ErrorAction Stop
    
    if ($response.data.citizens) {
        Write-Host "✓ Found $($response.data.citizens.Count) citizens" -ForegroundColor Green
        $response.data.citizens | Select-Object -First 3 | ForEach-Object {
            Write-Host "  • $($_.firstName) $($_.lastName) - $($_.email)" -ForegroundColor White
        }
    } else {
        Write-Host "✓ GraphQL endpoint working (no citizens yet)" -ForegroundColor Green
    }
} catch {
    Write-Host "✗ GraphQL query failed: $($_.Exception.Message)" -ForegroundColor Red
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "✓ Testing Complete!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "You can now:" -ForegroundColor Yellow
Write-Host "  • Create new vehicles: POST http://localhost:3000/api/mobility/vehicles" -ForegroundColor White
Write-Host "  • View traffic: GET http://localhost:3000/api/mobility/traffic" -ForegroundColor White
Write-Host "  • Use GraphQL Playground: http://localhost:3005/graphql" -ForegroundColor White
Write-Host ""
