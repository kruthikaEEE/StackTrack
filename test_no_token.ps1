# Test Registration WITHOUT Token

$body = @{
    name = "Test No Token"
    email = "testnotoken_$(Get-Random)@example.com"
    password = "password123"
} | ConvertTo-Json

$headers = @{
    "Content-Type" = "application/json"
}

Write-Host "Sending registration request WITHOUT token..." -ForegroundColor Yellow

try {
    $response = Invoke-RestMethod -Uri "http://localhost:8080/api/v1/auth/register" -Method POST -Body $body -Headers $headers -ContentType "application/json"
    Write-Host "Success! Registration worked without token." -ForegroundColor Green
} catch {
    Write-Host "Failed!" -ForegroundColor Red
    Write-Host "Error Message: $($_.Exception.Message)"
    if ($_.Exception.Response) {
         Write-Host "Status Code: $($_.Exception.Response.StatusCode.value__)"
    }
}
