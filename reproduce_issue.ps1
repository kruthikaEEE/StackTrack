# Reproduce 403 with Invalid Token

$invalidToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c"
$headers = @{
    "Authorization" = "Bearer $invalidToken"
    "Content-Type" = "application/json"
}
$body = @{
    name = "Test User Repro"
    email = "testrepro_$(Get-Random)@example.com"
    password = "password123"
} | ConvertTo-Json

Write-Host "Sending registration request with INVALID token..." -ForegroundColor Yellow

try {
    $response = Invoke-RestMethod -Uri "http://localhost:8080/api/v1/auth/register" -Method POST -Body $body -Headers $headers -ContentType "application/json"
    Write-Host "Success! (Unexpected if bug exists)" -ForegroundColor Green
} catch {
    Write-Host "Failed!" -ForegroundColor Red
    Write-Host "Error Message: $($_.Exception.Message)"
    if ($_.Exception.Response) {
         Write-Host "Status Code: $($_.Exception.Response.StatusCode.value__)"
    }
}
