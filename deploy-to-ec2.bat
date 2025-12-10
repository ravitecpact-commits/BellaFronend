@echo off
REM Batch script to deploy to EC2
REM Usage: deploy-to-ec2.bat "C:\path\to\your-key.pem"

setlocal enabledelayedexpansion

set EC2_HOST=ec2-98-94-15-239.compute-1.amazonaws.com
set EC2_USER=ec2-user
set REMOTE_PATH=/home/ec2-user/bella-frontend

echo ==========================================
echo Deploying Bella Frontend to EC2
echo ==========================================

if "%~1"=="" (
    echo Error: Please provide the path to your .pem key file
    echo Usage: deploy-to-ec2.bat "C:\path\to\your-key.pem"
    exit /b 1
)

set KEY_PATH=%~1

if not exist "%KEY_PATH%" (
    echo Error: Key file not found at: %KEY_PATH%
    exit /b 1
)

echo Using key file: %KEY_PATH%

echo.
echo [Step 1] Uploading files to EC2...
echo This may take a few minutes...

scp -i "%KEY_PATH%" -r . %EC2_USER%@%EC2_HOST%:%REMOTE_PATH%

if errorlevel 1 (
    echo.
    echo Error: Upload failed
    exit /b 1
)

echo.
echo [Step 2] Connecting to EC2 and deploying...
echo You may be prompted to accept the host key (type 'yes')

ssh -i "%KEY_PATH%" %EC2_USER%@%EC2_HOST% "cd /home/ec2-user/bella-frontend && chmod +x quick-deploy.sh && ./quick-deploy.sh"

if errorlevel 1 (
    echo.
    echo Error: Deployment failed
    echo You can manually connect using:
    echo   ssh -i "%KEY_PATH%" %EC2_USER%@%EC2_HOST%
    exit /b 1
)

echo.
echo ==========================================
echo Deployment completed successfully!
echo ==========================================
echo.
echo Access your application at:
echo   http://%EC2_HOST%:8173
echo.

