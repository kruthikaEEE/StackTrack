$baseUrl = "http://localhost:8080/api/v1"
$email = "test_auto_$(Get-Random)@example.com"
$password = "password123"

Write-Host "1. Registering User..."
$regBody = @{
    name = "Test User Auto"
    email = $email
    password = $password
} | ConvertTo-Json

try {
    $regResponse = Invoke-RestMethod -Method Post -Uri "$baseUrl/auth/register" -ContentType "application/json" -Body $regBody
    $token = $regResponse.token
    Write-Host "   Success! Token received." -ForegroundColor Green
} catch {
    Write-Host "   Failed to register: $_" -ForegroundColor Red
    exit 1
}

Write-Host "2. Logging In..."
$loginBody = @{
    email = $email
    password = $password
} | ConvertTo-Json

try {
    $loginResponse = Invoke-RestMethod -Method Post -Uri "$baseUrl/auth/login" -ContentType "application/json" -Body $loginBody
    $token = $loginResponse.token # Refresh token
    Write-Host "   Success! Login successful." -ForegroundColor Green
} catch {
    Write-Host "   Failed to login: $_" -ForegroundColor Red
    if ($_.Exception.Response) {
        $reader = New-Object System.IO.StreamReader($_.Exception.Response.GetResponseStream())
        $errBody = $reader.ReadToEnd()
        Write-Host "   Error Body: $errBody" -ForegroundColor Yellow
    }
    exit 1
}

Write-Host "3. Adding Submission..."
$subBody = @{
    problemTitle = "Test Problem"
    problemLink = "https://leetcode.com/problems/test"
    platform = "LEETCODE"
    difficulty = "EASY"
    notes = "Automated test submission"
} | ConvertTo-Json

$headers = @{
    Authorization = "Bearer $token"
}

try {
    $subResponse = Invoke-RestMethod -Method Post -Uri "$baseUrl/submissions" -ContentType "application/json" -Body $subBody -Headers $headers
    Write-Host "   Success! Submission added. ID: $($subResponse.id)" -ForegroundColor Green
} catch {
    Write-Host "   Failed to add submission: $_" -ForegroundColor Red
    # specific error details
    if ($_.Exception.Response) {
        $reader = New-Object System.IO.StreamReader($_.Exception.Response.GetResponseStream())
        $errBody = $reader.ReadToEnd()
        Write-Host "   Error Body: $errBody" -ForegroundColor Yellow
    }
    exit 1
}

Write-Host "4. Getting Dashboard..."
try {
    $dashResponse = Invoke-RestMethod -Method Get -Uri "$baseUrl/dashboard" -Headers $headers
    Write-Host "   Success! Dashboard retrieved." -ForegroundColor Green
    Write-Host "   Total Submissions: $($dashResponse.totalSubmissions)"
    Write-Host "   Current Streak: $($dashResponse.currentStreak)"
} catch {
    Write-Host "   Failed to get dashboard: $_" -ForegroundColor Red
    exit 1
}

Write-Host "All tests passed!" -ForegroundColor Cyan
