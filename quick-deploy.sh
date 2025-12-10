#!/bin/bash

# Quick deployment script for AWS EC2
# Run this script directly on your EC2 instance

set -e

echo "🚀 Starting Bella Frontend Deployment..."

# Install Node.js if not present
if ! command -v node &> /dev/null; then
    echo "📦 Installing Node.js..."
    curl -fsSL https://rpm.nodesource.com/setup_20.x | sudo bash - 2>/dev/null || curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
    sudo yum install -y nodejs 2>/dev/null || sudo apt-get install -y nodejs
fi

echo "✅ Node.js $(node -v) installed"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Build the application
echo "🔨 Building application..."
npm run build

# Install serve if not present
if ! command -v serve &> /dev/null; then
    echo "📦 Installing serve..."
    sudo npm install -g serve
fi

# Stop existing server
echo "🛑 Stopping existing server..."
sudo lsof -ti:8173 | xargs sudo kill -9 2>/dev/null || true
sleep 2

# Start server
echo "🚀 Starting server on port 8173..."
nohup serve -s dist -l 8173 --host 0.0.0.0 > /tmp/bella-frontend.log 2>&1 &

sleep 3

# Check if server is running
if sudo lsof -Pi :8173 -sTCP:LISTEN -t >/dev/null ; then
    echo "✅ Server is running!"
    echo "🌐 Access your application at: http://ec2-98-94-15-239.compute-1.amazonaws.com:8173"
    echo "📋 Logs: tail -f /tmp/bella-frontend.log"
else
    echo "❌ Server failed to start. Check logs: cat /tmp/bella-frontend.log"
    exit 1
fi

