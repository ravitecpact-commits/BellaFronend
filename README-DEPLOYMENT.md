# AWS EC2 Deployment Guide

This guide will help you deploy the Bella Frontend application to AWS EC2 instance.

## Prerequisites

1. AWS EC2 instance running (Ubuntu/Linux or Amazon Linux)
2. SSH access to the EC2 instance
3. Security group configured to allow inbound traffic on port 8173

## Deployment Steps

### Step 1: Connect to EC2 Instance

```bash
ssh -i your-key.pem ec2-user@ec2-34-229-10-84.compute-1.amazonaws.com
```

### Step 2: Install Required Dependencies

#### For Amazon Linux 2 / CentOS:

```bash
# Update system
sudo yum update -y

# Install Node.js 20.x
curl -fsSL https://rpm.nodesource.com/setup_20.x | sudo bash -
sudo yum install -y nodejs

# Verify installation
node -v
npm -v
```

#### For Ubuntu:

```bash
# Update system
sudo apt update

# Install Node.js 20.x
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# Verify installation
node -v
npm -v
```

### Step 3: Clone or Upload Project Files

#### Option A: Using Git (Recommended)

```bash
# Install git if not already installed
sudo yum install -y git  # For Amazon Linux
# OR
sudo apt install -y git  # For Ubuntu

# Clone the repository
cd /home/ec2-user
git clone https://github.com/ravitecpact-commits/BellaFronend.git bella-frontend
cd bella-frontend
```

#### Option B: Upload Files via SCP

From your local machine:

```bash
scp -i your-key.pem -r . ec2-user@ec2-34-229-10-84.compute-1.amazonaws.com:/home/ec2-user/bella-frontend
```

### Step 4: Configure Environment Variables

```bash
cd /home/ec2-user/bella-frontend

# Create .env file from env.frontend
cp env.frontend .env

# Edit .env file with production URLs (if needed)
nano .env
```

Update the `.env` file with production backend URL:
```
VITE_BACKEND_URL="http://your-backend-url/newbackend/api/"
VITE_LLM_URL="http://your-llm-url/api/v1/emotion/analyze"
```

### Step 5: Install Dependencies and Build

```bash
# Install dependencies
npm install

# Build the application
npm run build
```

### Step 6: Install and Run Production Server

#### Option A: Using serve (Simple)

```bash
# Install serve globally
sudo npm install -g serve

# Run the server
nohup serve -s dist -l 8173 > /tmp/bella-frontend.log 2>&1 &
```

#### Option B: Using PM2 (Recommended for Production)

```bash
# Install PM2
sudo npm install -g pm2

# Start the application
pm2 serve dist 8173 --name bella-frontend --spa

# Save PM2 configuration
pm2 save

# Setup PM2 to start on system boot
pm2 startup
# Follow the instructions shown
```

### Step 7: Configure Security Group

Ensure your EC2 security group allows inbound traffic on port 8173:

1. Go to AWS Console → EC2 → Security Groups
2. Select your instance's security group
3. Add inbound rule:
   - Type: Custom TCP
   - Port: 8173
   - Source: 0.0.0.0/0 (or your specific IP)

### Step 8: Access the Application

Open your browser and navigate to:
```
http://ec2-34-229-10-84.compute-1.amazonaws.com:8173
```

## Using the Deployment Script

You can also use the provided deployment script:

```bash
# Make the script executable
chmod +x deploy.sh

# Run the deployment script
./deploy.sh
```

## Troubleshooting

### Check if the server is running:

```bash
# Check if port 8173 is listening
sudo netstat -tlnp | grep 8173
# OR
sudo ss -tlnp | grep 8173
```

### View logs:

```bash
# If using serve
tail -f /tmp/bella-frontend.log

# If using PM2
pm2 logs bella-frontend
```

### Restart the server:

```bash
# If using serve
sudo lsof -ti:8173 | xargs sudo kill -9
nohup serve -s dist -l 8173 > /tmp/bella-frontend.log 2>&1 &

# If using PM2
pm2 restart bella-frontend
```

### Check Node.js and npm versions:

```bash
node -v
npm -v
```

## Updating the Application

To update the application after making changes:

```bash
cd /home/ec2-user/bella-frontend

# Pull latest changes (if using git)
git pull origin main

# Install any new dependencies
npm install

# Rebuild
npm run build

# Restart the server
pm2 restart bella-frontend
# OR
sudo lsof -ti:8173 | xargs sudo kill -9
nohup serve -s dist -l 8173 > /tmp/bella-frontend.log 2>&1 &
```

## Notes

- The application runs on port 8173 by default
- Make sure your backend API is accessible from the EC2 instance
- Consider using a reverse proxy (nginx) for production deployments
- Set up SSL/TLS certificates for HTTPS in production

