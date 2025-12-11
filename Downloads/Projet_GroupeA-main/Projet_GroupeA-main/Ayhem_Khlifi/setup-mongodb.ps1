# MongoDB Atlas Connection String Setup Helper
# Run this script after you get your MongoDB Atlas connection string

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "MongoDB Atlas Setup Helper" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "Instructions:" -ForegroundColor Yellow
Write-Host "1. Go to MongoDB Atlas (https://cloud.mongodb.com)" -ForegroundColor White
Write-Host "2. Click 'Connect' on your cluster" -ForegroundColor White
Write-Host "3. Choose 'Connect your application'" -ForegroundColor White
Write-Host "4. Copy the connection string" -ForegroundColor White
Write-Host "5. Replace <password> with your actual password" -ForegroundColor White
Write-Host ""

# Ask for connection string
Write-Host "Paste your MongoDB Atlas connection string:" -ForegroundColor Green
Write-Host "(Example: mongodb+srv://user:password@cluster.mongodb.net/)" -ForegroundColor Gray
$connectionString = Read-Host "Connection String"

if ([string]::IsNullOrWhiteSpace($connectionString)) {
    Write-Host ""
    Write-Host "❌ No connection string provided. Exiting..." -ForegroundColor Red
    exit 1
}

# Validate it looks like a MongoDB connection string
if ($connectionString -notmatch "mongodb(\+srv)?://") {
    Write-Host ""
    Write-Host "❌ Invalid connection string format!" -ForegroundColor Red
    Write-Host "Should start with 'mongodb://' or 'mongodb+srv://'" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "✓ Valid connection string detected!" -ForegroundColor Green
Write-Host ""

# Update Mobility Service .env
Write-Host "Updating Mobility Service..." -ForegroundColor Yellow
$mobilityEnvPath = ".\services\mobility-service\.env"
$mobilityEnv = Get-Content $mobilityEnvPath -Raw
$mobilityConnectionString = $connectionString
if ($connectionString -notmatch "/[a-zA-Z_-]+\?") {
    # Add database name if not present
    $mobilityConnectionString = $connectionString -replace "(/?)(\?|$)", "/mobility_db`$2"
} else {
    $mobilityConnectionString = $connectionString -replace "/[a-zA-Z_-]+\?", "/mobility_db?"
}
$mobilityEnv = $mobilityEnv -replace "MONGODB_URI=.*", "MONGODB_URI=$mobilityConnectionString"
Set-Content -Path $mobilityEnvPath -Value $mobilityEnv -NoNewline
Write-Host "✓ Mobility Service updated" -ForegroundColor Green

# Update Citizen Service .env
Write-Host "Updating Citizen Service..." -ForegroundColor Yellow
$citizenEnvPath = ".\services\citizen-service\.env"
$citizenEnv = Get-Content $citizenEnvPath -Raw
$citizenConnectionString = $connectionString
if ($connectionString -notmatch "/[a-zA-Z_-]+\?") {
    $citizenConnectionString = $connectionString -replace "(/?)(\?|$)", "/citizen_db`$2"
} else {
    $citizenConnectionString = $connectionString -replace "/[a-zA-Z_-]+\?", "/citizen_db?"
}
$citizenEnv = $citizenEnv -replace "MONGODB_URI=.*", "MONGODB_URI=$citizenConnectionString"
Set-Content -Path $citizenEnvPath -Value $citizenEnv -NoNewline
Write-Host "✓ Citizen Service updated" -ForegroundColor Green

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "✓ MongoDB Configuration Complete!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "1. Run: .\start-services.ps1" -ForegroundColor White
Write-Host "2. Test with: curl.exe http://localhost:3002/health" -ForegroundColor White
Write-Host ""
Write-Host "Note: Air Quality and Alerts services need MySQL and PostgreSQL" -ForegroundColor Gray
Write-Host "For now, you can test with just Mobility and Citizen services!" -ForegroundColor Gray
