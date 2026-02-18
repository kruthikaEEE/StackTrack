# Test Authentication Flow

Write-Host "=== Testing DSA Tracker Authentication ===" -ForegroundColor Cyan

# Test 1: Register a new user
Write-Host "`n1. Testing Registration..." -ForegroundColor Yellow
$registerBody = @{
    name = "Test User"
    email = "testuser_$(Get-Random)@example.com"
    password = "password123"
} | ConvertTo-Json

try {
    $registerResponse = Invoke-RestMethod -Uri "http://localhost:8080/api/v1/auth/register" -Method POST -Body $registerBody -ContentType "application/json"
    Write-Host "✓ Registration successful!" -ForegroundColor Green
    Write-Host "  Token: $($registerResponse.token.Substring(0, 20))..." -ForegroundColor Gray
    Write-Host "  User ID: $($registerResponse.userId)" -ForegroundColor Gray
    Write-Host "  Name: $($registerResponse.name)" -ForegroundColor Gray
    Write-Host "  Email: $($registerResponse.email)" -ForegroundColor Gray
    
    $token = $registerResponse.token
    
    # Test 2: Get Dashboard with token
    Write-Host "`n2. Testing Dashboard Access..." -ForegroundColor Yellow
    $headers = @{
        "Authorization" = "Bearer $token"
        "Content-Type" = "application/json"
    }
    
    $dashboardResponse = Invoke-RestMethod -Uri "http://localhost:8080/api/v1/dashboard" -Method GET -Headers $headers
    Write-Host "✓ Dashboard access successful!" -ForegroundColor Green
    Write-Host "  Total Submissions: $($dashboardResponse.totalSubmissions)" -ForegroundColor Gray
    Write-Host "  Current Streak: $($dashboardResponse.currentStreak)" -ForegroundColor Gray
    
    # Test 3: Get Submissions list
    Write-Host "`n3. Testing Submissions List..." -ForegroundColor Yellow
    $submissionsResponse = Invoke-RestMethod -Uri "http://localhost:8080/api/v1/submissions" -Method GET -Headers $headers
    Write-Host "✓ Submissions list retrieved!" -ForegroundColor Green
    Write-Host "  Number of Submissions: $($submissionsResponse.length)" -ForegroundColor Gray
    
    Write-Host "`n=== All Tests Passed! ===" -ForegroundColor Green
    
} catch {
    Write-Host "✗ Error: $($_.Exception.Message)" -ForegroundColor Red
    if ($_.ErrorDetails.Message) {
        Write-Host "  Details: $($_.ErrorDetails.Message)" -ForegroundColor Red
    }
    Write-Host "  Status Code: $($_.Exception.Response.StatusCode.value__)" -ForegroundColor Red
}
