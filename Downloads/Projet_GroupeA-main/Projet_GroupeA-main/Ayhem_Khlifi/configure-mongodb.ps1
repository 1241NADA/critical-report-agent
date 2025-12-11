# MongoDB Atlas Connection Configuration
# This script will update your project with the MongoDB connection string

param(
    [Parameter(Mandatory=$true)]
    [string]$ConnectionString
)

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Configuring MongoDB for Smart City Platform" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Validate connection string
if ($ConnectionString -notmatch "mongodb(\+srv)?://") {
    Write-Host "❌ Invalid connection string format!" -ForegroundColor Red
    Write-Host "Should start with 'mongodb://' or 'mongodb+srv://'" -ForegroundColor Red
    exit 1
}

Write-Host "✓ Valid connection string detected!" -ForegroundColor Green
Write-Host ""

# Update Mobility Service
Write-Host "Updating Mobility Service..." -ForegroundColor Yellow
$mobilityEnvPath = ".\services\mobility-service\.env"
$mobilityConnectionString = $ConnectionString
if ($ConnectionString -notmatch "/[a-zA-Z_-]+\?") {
    $mobilityConnectionString = $ConnectionString -replace "(/?)(\?|$)", "/mobility_db`$2"
} else {
    $mobilityConnectionString = $ConnectionString -replace "/[a-zA-Z_-]+\?", "/mobility_db?"
}
$mobilityEnv = "PORT=3002`nMONGODB_URI=$mobilityConnectionString`nNODE_ENV=development`n"
Set-Content -Path $mobilityEnvPath -Value $mobilityEnv -NoNewline
Write-Host "✓ Mobility Service configured" -ForegroundColor Green

# Update Citizen Service
Write-Host "Updating Citizen Service..." -ForegroundColor Yellow
$citizenEnvPath = ".\services\citizen-service\.env"
$citizenConnectionString = $ConnectionString
if ($ConnectionString -notmatch "/[a-zA-Z_-]+\?") {
    $citizenConnectionString = $ConnectionString -replace "(/?)(\?|$)", "/citizen_db`$2"
} else {
    $citizenConnectionString = $ConnectionString -replace "/[a-zA-Z_-]+\?", "/citizen_db?"
}
$citizenEnv = "PORT=3005`nMONGODB_URI=$citizenConnectionString`nNODE_ENV=development`n"
Set-Content -Path $citizenEnvPath -Value $citizenEnv -NoNewline
Write-Host "✓ Citizen Service configured" -ForegroundColor Green

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "✓ MongoDB Configuration Complete!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Next: Restart your services to apply changes" -ForegroundColor Yellow
Write-Host "Run: .\start-services.ps1" -ForegroundColor Cyan
Write-Host ""
