#!/bin/bash

echo "🎬 Pet Store API Automation Demo Workflow"
echo "========================================="

# Start server in background
echo "🌟 Starting dashboard server..."
node src/server/app.js &
SERVER_PID=$!

# Wait for server to start
sleep 3

echo "📊 Checking current coverage status..."
curl -s http://localhost:3000/api/coverage/all | jq '.summary'

echo ""
echo "❌ Checking non-automated endpoints..."
curl -s http://localhost:3000/api/coverage/not-automated | jq '.endpoints[] | .method + " " + .path'

echo ""
echo "🎯 Coverage Summary:"
curl -s http://localhost:3000/api/coverage/all | jq -r '"Total: \(.summary.total), Automated: \(.summary.automated), Coverage: \(.summary.coveragePercentage)%"'

echo ""
echo "🌐 Dashboard available at: http://localhost:3000"
echo "📱 API endpoints:"
echo "  - GET /api/coverage/all"
echo "  - GET /api/coverage/not-automated"
echo ""
echo "Press Ctrl+C to stop the server"

# Wait for user to stop
wait $SERVER_PID
