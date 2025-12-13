#!/bin/bash

# Test Health Check
echo "=== Testing Health Check ==="
curl -X GET http://localhost:3000/api/health

echo -e "\n\n=== Testing Campus Endpoints ==="

# Create Campus
echo "Creating Campus..."
curl -X POST http://localhost:3000/api/campus \
  -H "Content-Type: application/json" \
  -d '{
    "campus_name": "Main Campus",
    "location": "123 University Ave"
  }'

echo -e "\n\n=== Get All Campus ==="
curl -X GET http://localhost:3000/api/campus

echo -e "\n\n=== Testing Role Endpoints ==="

# Create Role
echo "Creating Role..."
curl -X POST http://localhost:3000/api/role \
  -H "Content-Type: application/json" \
  -d '{
    "role_name": "admin",
    "description": "Administrator"
  }'

echo -e "\n\n=== Get All Roles ==="
curl -X GET http://localhost:3000/api/role

echo -e "\n\n=== Testing Auth Endpoints ==="

# Register User
echo "Registering User..."
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "first_name": "John",
    "last_name": "Doe",
    "email": "john@example.com",
    "password": "Password123!",
    "campus_id": 1,
    "role_id": 1
  }'

echo -e "\n"
