#!/bin/bash

# Test script for File Server
echo "🧪 Testing File Server..."

# Check if Go is installed
if ! command -v go &> /dev/null; then
    echo "❌ Go is not installed. Please install Go first."
    exit 1
fi

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    echo "📝 Creating .env file..."
    cp .env.example .env
fi

# Download dependencies
echo "📦 Downloading dependencies..."
go mod tidy

# Build the project
echo "🔨 Building project..."
go build -o file-server

if [ $? -eq 0 ]; then
    echo "✅ Build successful!"
    echo ""
    echo "🚀 To run the server:"
    echo "   ./file-server"
    echo ""
    echo "🌐 Then open: http://localhost:8080"
    echo "👤 Login with: admin / admin123"
    echo ""
    echo "📁 Files will be stored in: ./uploads/"
else
    echo "❌ Build failed!"
    exit 1
fi