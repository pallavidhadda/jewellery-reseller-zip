#!/bin/bash
echo "Starting JewelHaat Backend..."
cd backend
../venv_new/bin/uvicorn main:app --host 0.0.0.0 --port 8000
