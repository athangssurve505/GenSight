#!/usr/bin/env pwsh
# GenSight Backend API Test Suite
# Run this script to test all backend endpoints

Write-Host "GenSight Backend API Test Suite" -ForegroundColor Cyan
Write-Host "===================================" -ForegroundColor Cyan
Write-Host ""

$baseUrl = "http://localhost:5000/api"
$token = $null

# Test 1: Register User
Write-Host "1. Testing User Registration..." -ForegroundColor Yellow
try {
    $registerBody = @{
        username = "testuser_$(Get-Random)"
        email = "test_$(Get-Random)@example.com"
        password = "password123"
        confirmPassword = "password123"
    } | ConvertTo-Json

    $response = Invoke-WebRequest -Uri "$baseUrl/auth/register" `
        -Method POST `
        -Headers @{"Content-Type"="application/json"} `
        -Body $registerBody `
        -UseBasicParsing

    $data = $response.Content | ConvertFrom-Json
    $token = $data.token
    
    Write-Host "PASS: Registration successful!" -ForegroundColor Green
    Write-Host "Username: $($data.user.username)" -ForegroundColor Gray
    Write-Host "Email: $($data.user.email)" -ForegroundColor Gray
    Write-Host ""
} catch {
    Write-Host "FAIL: Registration failed: $_" -ForegroundColor Red
    exit 1
}

# Test 2: Get Current User
Write-Host "2. Testing Get Current User..." -ForegroundColor Yellow
try {
    $response = Invoke-WebRequest -Uri "$baseUrl/auth/me" `
        -Method GET `
        -Headers @{"Authorization"="Bearer $token"} `
        -UseBasicParsing

    $data = $response.Content | ConvertFrom-Json
    
    Write-Host "PASS: Get current user successful!" -ForegroundColor Green
    Write-Host "Username: $($data.user.username)" -ForegroundColor Gray
    Write-Host ""
} catch {
    Write-Host "FAIL: Get current user failed: $_" -ForegroundColor Red
}

# Test 3: Health Check
Write-Host "3. Testing Health Check..." -ForegroundColor Yellow
try {
    $response = Invoke-WebRequest -Uri "http://localhost:5000/health" `
        -Method GET `
        -UseBasicParsing

    $data = $response.Content | ConvertFrom-Json
    
    Write-Host "PASS: Health check passed!" -ForegroundColor Green
    Write-Host "Status: $($data.status)" -ForegroundColor Gray
    Write-Host ""
} catch {
    Write-Host "FAIL: Health check failed: $_" -ForegroundColor Red
}

# Test 4: Get User Analyses
Write-Host "4. Testing Get User Analyses..." -ForegroundColor Yellow
try {
    $response = Invoke-WebRequest -Uri "$baseUrl/geo/analyses" `
        -Method GET `
        -Headers @{"Authorization"="Bearer $token"} `
        -UseBasicParsing

    $data = $response.Content | ConvertFrom-Json
    
    Write-Host "PASS: Get analyses successful!" -ForegroundColor Green
    Write-Host "Total: $($data.pagination.total)" -ForegroundColor Gray
    Write-Host ""
} catch {
    Write-Host "FAIL: Get analyses failed: $_" -ForegroundColor Red
}

# Test 5: Get Statistics
Write-Host "5. Testing Get Statistics..." -ForegroundColor Yellow
try {
    $response = Invoke-WebRequest -Uri "$baseUrl/geo/statistics" `
        -Method GET `
        -Headers @{"Authorization"="Bearer $token"} `
        -UseBasicParsing

    $data = $response.Content | ConvertFrom-Json
    
    Write-Host "PASS: Get statistics successful!" -ForegroundColor Green
    Write-Host "Total Analyses: $($data.totalAnalyses)" -ForegroundColor Gray
    Write-Host "Average GEO Score: $($data.averageGeoScore)" -ForegroundColor Gray
    Write-Host ""
} catch {
    Write-Host "FAIL: Get statistics failed: $_" -ForegroundColor Red
}

Write-Host "===================================" -ForegroundColor Cyan
Write-Host "Backend testing complete!" -ForegroundColor Green
Write-Host ""
Write-Host "Next Steps:" -ForegroundColor Cyan
Write-Host "1. Add GEMINI_API_KEY to .env" -ForegroundColor Gray
Write-Host "2. Add FIRECRAWL_API_KEY to .env" -ForegroundColor Gray
Write-Host "3. Test GEO analysis with real API keys" -ForegroundColor Gray
