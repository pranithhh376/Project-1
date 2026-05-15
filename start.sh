#!/bin/bash
# IndieGamer Hub - Quick Start Script for Mac/Linux

echo ""
echo "========================================="
echo "  IndieGamer Hub - Quick Start"
echo "========================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "ERROR: Node.js is not installed!"
    echo "Please download and install Node.js from: https://nodejs.org/"
    exit 1
fi

echo "[✓] Node.js found"
echo ""

# Check if MongoDB is running
if ! nc -z localhost 27017 2>/dev/null; then
    echo "WARNING: MongoDB may not be running!"
    echo "Please start MongoDB before continuing."
    echo ""
    read -p "Press Enter to continue anyway..."
fi

# Start Backend
echo ""
echo "[Step 1] Starting Backend Server (Port 5000)..."
echo ""
cd indiehub-backend
npm run dev &
BACKEND_PID=$!
sleep 3

# Start Frontend
echo "[Step 2] Starting Frontend Server (Port 3000)..."
echo ""
cd ../indiehub-frontend
npm start &
FRONTEND_PID=$!
sleep 2

echo ""
echo "========================================="
echo "  Services Starting..."
echo "========================================="
echo ""
echo "[→] Backend: http://localhost:5000"
echo "[→] Frontend: http://localhost:3000"
echo ""
echo "Opening browser in 5 seconds..."
sleep 5

# Open browser
open http://localhost:3000 2>/dev/null || xdg-open http://localhost:3000 2>/dev/null

echo ""
echo "[✓] IndieGamer Hub is ready!"
echo ""
echo "To stop services:"
echo "  1. Press Ctrl+C in each terminal"
echo "  2. Or close the terminal windows"
echo ""

wait
