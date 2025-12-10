# PowerShell deployment script for AWS EC2 (Windows)
# This script can be used if the EC2 instance is Windows-based

Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "Bella Frontend Deployment Script" -ForegroundColor Cyan
Write-Host "==========================================" -ForegroundColor Cyan

# Check if Node.js is installed
if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
    Write-Host "Node.js is not installed. Please install Node.js first." -ForegroundColor Red
    Write-Host "Download from: https://nodejs.org/" -ForegroundColor Yellow
    exit 1
}

$nodeVersion = node -v
Write-Host "Node.js version: $nodeVersion" -ForegroundColor Green

# Check if npm is installed
if (-not (Get-Command npm -ErrorAction SilentlyContinue)) {
    Write-Host "npm is not installed. Please install npm first." -ForegroundColor Red
    exit 1
}

$npmVersion = npm -v
Write-Host "npm version: $npmVersion" -ForegroundColor Green

# Navigate to project directory
$projectDir = "C:\bella-frontend"
if (-not (Test-Path $projectDir)) {
    Write-Host "Project directory not found. Creating directory..." -ForegroundColor Yellow
    New-Item -ItemType Directory -Path $projectDir -Force
}

Set-Location $projectDir

# Install dependencies
Write-Host "Installing dependencies..." -ForegroundColor Cyan
npm install

# Build the application
Write-Host "Building application..." -ForegroundColor Cyan
npm run build

# Check if build was successful
if (-not (Test-Path "dist")) {
    Write-Host "Build failed! dist directory not found." -ForegroundColor Red
    exit 1
}

Write-Host "Build completed successfully!" -ForegroundColor Green

# Install serve globally if not already installed
if (-not (Get-Command serve -ErrorAction SilentlyContinue)) {
    Write-Host "Installing serve..." -ForegroundColor Cyan
    npm install -g serve
}

# Stop any existing process on port 8173
Write-Host "Stopping any existing process on port 8173..." -ForegroundColor Cyan
$existingProcess = Get-NetTCPConnection -LocalPort 8173 -ErrorAction SilentlyContinue
if ($existingProcess) {
    Stop-Process -Id $existingProcess.OwningProcess -Force -ErrorAction SilentlyContinue
}

# Start the server
Write-Host "Starting server on port 8173..." -ForegroundColor Cyan
Start-Process -NoNewWindow -FilePath "serve" -ArgumentList "-s", "dist", "-l", "8173"

Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "Deployment completed!" -ForegroundColor Green
Write-Host "Application is running on http://ec2-34-229-10-84.compute-1.amazonaws.com:8173" -ForegroundColor Yellow
Write-Host "==========================================" -ForegroundColor Cyan

