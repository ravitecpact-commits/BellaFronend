# PowerShell script to deploy to EC2
# Usage: .\deploy-to-ec2.ps1 -KeyPath "C:\path\to\your-key.pem"

param(
    [Parameter(Mandatory=$true)]
    [string]$KeyPath
)

$EC2_HOST = "ec2-98-94-15-239.compute-1.amazonaws.com"
$EC2_USER = "ec2-user"
$REMOTE_PATH = "/home/ec2-user/bella-frontend"

Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "Deploying Bella Frontend to EC2" -ForegroundColor Cyan
Write-Host "==========================================" -ForegroundColor Cyan

# Check if key file exists
if (-not (Test-Path $KeyPath)) {
    Write-Host "Error: Key file not found at: $KeyPath" -ForegroundColor Red
    exit 1
}

Write-Host "Using key file: $KeyPath" -ForegroundColor Green

# Step 1: Upload files using SCP
Write-Host "`n[Step 1] Uploading files to EC2..." -ForegroundColor Yellow
Write-Host "This may take a few minutes..." -ForegroundColor Yellow

$scpCommand = "scp -i `"$KeyPath`" -r . ${EC2_USER}@${EC2_HOST}:${REMOTE_PATH}"

try {
    Invoke-Expression $scpCommand
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ Files uploaded successfully!" -ForegroundColor Green
    } else {
        Write-Host "❌ Upload failed with exit code: $LASTEXITCODE" -ForegroundColor Red
        exit 1
    }
} catch {
    Write-Host "❌ Error during upload: $_" -ForegroundColor Red
    exit 1
}

# Step 2: Connect and deploy
Write-Host "`n[Step 2] Connecting to EC2 and deploying..." -ForegroundColor Yellow

$sshCommand = @"
ssh -i `"$KeyPath`" ${EC2_USER}@${EC2_HOST} << 'ENDSSH'
cd /home/ec2-user/bella-frontend
chmod +x quick-deploy.sh
./quick-deploy.sh
ENDSSH
"@

Write-Host "Executing deployment commands on EC2..." -ForegroundColor Yellow
Write-Host "You may be prompted to accept the host key (type 'yes')" -ForegroundColor Yellow

try {
    Invoke-Expression $sshCommand
    if ($LASTEXITCODE -eq 0) {
        Write-Host "`n✅ Deployment completed successfully!" -ForegroundColor Green
        Write-Host "`n🌐 Access your application at:" -ForegroundColor Cyan
        Write-Host "   http://${EC2_HOST}:8173" -ForegroundColor Yellow
    } else {
        Write-Host "`n❌ Deployment failed with exit code: $LASTEXITCODE" -ForegroundColor Red
        Write-Host "Please check the error messages above." -ForegroundColor Yellow
    }
} catch {
    Write-Host "`n❌ Error during deployment: $_" -ForegroundColor Red
    Write-Host "`nYou can manually connect using:" -ForegroundColor Yellow
    Write-Host "   ssh -i `"$KeyPath`" ${EC2_USER}@${EC2_HOST}" -ForegroundColor Cyan
}

