#!/bin/bash

# Deployment script for AWS EC2
# This script should be run on the EC2 instance

set -e

echo "=========================================="
echo "Bella Frontend Deployment Script"
echo "=========================================="

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "Node.js is not installed. Installing Node.js..."
    curl -fsSL https://rpm.nodesource.com/setup_20.x | sudo bash -
    sudo yum install -y nodejs
fi

# Check Node.js version
NODE_VERSION=$(node -v)
echo "Node.js version: $NODE_VERSION"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "npm is not installed. Installing npm..."
    sudo yum install -y npm
fi

# Check npm version
NPM_VERSION=$(npm -v)
echo "npm version: $NPM_VERSION"

# Navigate to project directory (adjust path as needed)
PROJECT_DIR="/home/ec2-user/bella-frontend"
if [ ! -d "$PROJECT_DIR" ]; then
    echo "Project directory not found. Creating directory..."
    mkdir -p "$PROJECT_DIR"
fi

cd "$PROJECT_DIR"

# Pull latest code from git (if using git)
# git pull origin main

# Install dependencies
echo "Installing dependencies..."
npm install

# Build the application
echo "Building application..."
npm run build

# Check if build was successful
if [ ! -d "dist" ]; then
    echo "Build failed! dist directory not found."
    exit 1
fi

echo "Build completed successfully!"

# Install serve globally if not already installed
if ! command -v serve &> /dev/null; then
    echo "Installing serve..."
    sudo npm install -g serve
fi

# Kill any existing process on port 8173
echo "Stopping any existing process on port 8173..."
sudo lsof -ti:8173 | xargs sudo kill -9 2>/dev/null || true

# Start the server
echo "Starting server on port 8173..."
nohup serve -s dist -l 8173 > /tmp/bella-frontend.log 2>&1 &

echo "=========================================="
echo "Deployment completed!"
echo "Application is running on http://ec2-34-229-10-84.compute-1.amazonaws.com:8173"
echo "Logs are available at /tmp/bella-frontend.log"
echo "=========================================="

