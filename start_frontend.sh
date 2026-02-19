#!/bin/bash
echo "Starting JewelHaat Frontend..."
cd frontend
# Using the pre-installed Node binary path found on this system
PATH=/Users/apple/Library/Caches/ms-playwright-go/1.50.1:$PATH ./node_modules/.bin/next dev
