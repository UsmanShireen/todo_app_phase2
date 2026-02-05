#!/bin/bash

# Backend startup script for Todo API

echo "🚀 Starting Todo API Backend..."
echo ""

# Check if virtual environment exists
if [ ! -d "venv" ]; then
    echo "📦 Creating virtual environment..."
    python3 -m venv venv
    source venv/bin/activate
    pip install -r requirements.txt
else
    echo "🔌 Activating virtual environment..."
    source venv/bin/activate
fi

echo ""
echo "🔄 Installing/updating dependencies..."
pip install -r requirements.txt

echo ""
echo "🎮 Starting the FastAPI server..."
echo "   Press Ctrl+C to stop the server"
echo ""
echo "   API available at: http://127.0.0.1:8000"
echo "   API docs at: http://127.0.0.1:8000/docs"
echo ""

# Activate the virtual environment and start the server
source venv/bin/activate
uvicorn main:app --reload --port 8000 --host 0.0.0.0