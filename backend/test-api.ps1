# Test the GenSight Backend API

## 1. Register User
$registerBody = @{
    username = "testuser"
    email = "test@example.com"
    password = "password123"
    confirmPassword = "password123"
} | ConvertTo-Json

$registerResponse = Invoke-WebRequest -Uri "http://localhost:5000/api/auth/register" -Method POST -Headers @{"Content-Type"="application/json"} -Body $registerBody -UseBasicParsing

Write-Host "Registration Response:" -ForegroundColor Green
$registerData = $registerResponse.Content | ConvertFrom-Json
$registerData | ConvertTo-Json

# Save token for next requests
$token = $registerData.token
Write-Host "Token: $token" -ForegroundColor Yellow

## 2. Get Current User
$meResponse = Invoke-WebRequest -Uri "http://localhost:5000/api/auth/me" -Method GET -Headers @{"Authorization"="Bearer $token"} -UseBasicParsing

Write-Host "`nCurrent User Response:" -ForegroundColor Green
$meResponse.Content | ConvertFrom-Json | ConvertTo-Json

## 3. Create GEO Analysis
$analysisBody = @{
    brandName = "Tesla"
    query = "What are the best electric vehicle manufacturers?"
} | ConvertTo-Json

$analysisResponse = Invoke-WebRequest -Uri "http://localhost:5000/api/geo/analyze" -Method POST -Headers @{"Authorization"="Bearer $token"; "Content-Type"="application/json"} -Body $analysisBody -UseBasicParsing

Write-Host "`nGEO Analysis Response:" -ForegroundColor Green
$analysisResponse.Content | ConvertFrom-Json | ConvertTo-Json

## 4. Get Statistics
$statsResponse = Invoke-WebRequest -Uri "http://localhost:5000/api/geo/statistics" -Method GET -Headers @{"Authorization"="Bearer $token"} -UseBasicParsing

Write-Host "`nStatistics Response:" -ForegroundColor Green
$statsResponse.Content | ConvertFrom-Json | ConvertTo-Json
