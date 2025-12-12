#!/bin/bash

# Alumni Web Backend - Quick Test Script
# Run network tests, health checks, and build verification

echo "🚀 Alumni Web Backend - Setup Verification"
echo "=========================================="
echo ""

echo "📦 Running E2E Tests (Network Testing)..."
npm run test:e2e

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ All tests passed!"
    echo ""
    echo "Available API Endpoints:"
    echo "- GET http://localhost:3000/api"
    echo "- GET http://localhost:3000/api/health"
    echo ""
    echo "To start development server, run:"
    echo "  npm run start:dev"
    echo ""
else
    echo "❌ Tests failed"
    exit 1
fi
