#!/bin/bash

# Alumni Web Backend - API Testing Examples
# Usage: Run these commands to test the API

BASE_URL="http://localhost:3000/api"

echo "🎓 Alumni Web Backend - API Testing Guide"
echo "=========================================="
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# ===== AUTHENTICATION =====
echo -e "${YELLOW}1. REGISTRATION${NC}"
echo "POST /auth/register"
echo "---"
curl -X POST "$BASE_URL/auth/register" \
  -H "Content-Type: application/json" \
  -d '{
    "first_name": "John",
    "last_name": "Doe",
    "middle_name": "Michael",
    "email": "john@alumni.edu",
    "password": "SecurePass123!",
    "campus_id": 1,
    "role_id": 2,
    "position": "Developer"
  }' | jq .
echo ""
echo "Copy the token from response!"
echo ""

# ===== LOGIN =====
echo -e "${YELLOW}2. LOGIN${NC}"
echo "POST /auth/login"
echo "---"
curl -X POST "$BASE_URL/auth/login" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@alumni.edu",
    "password": "SecurePass123!"
  }' | jq .
echo ""
echo "Save TOKEN for next requests: TOKEN=your_token_here"
echo ""

# Set token variable (replace with actual token)
TOKEN="your_actual_token_here"

# ===== CAMPUS ENDPOINTS =====
echo -e "${YELLOW}3. CREATE CAMPUS${NC}"
echo "POST /campus (Protected)"
echo "---"
echo "Command:"
echo "curl -X POST '$BASE_URL/campus' \\"
echo "  -H 'Content-Type: application/json' \\"
echo "  -H 'Authorization: Bearer $TOKEN' \\"
echo "  -d '{\"campus_name\": \"East Campus\", \"location\": \"123 East St\"}'"
echo ""

# ===== GET ALL CAMPUSES =====
echo -e "${YELLOW}4. GET ALL CAMPUSES${NC}"
echo "GET /campus (Public)"
echo "---"
curl -X GET "$BASE_URL/campus" \
  -H "Content-Type: application/json" | jq .
echo ""

# ===== ROLE ENDPOINTS =====
echo -e "${YELLOW}5. GET ALL ROLES${NC}"
echo "GET /role (Public)"
echo "---"
curl -X GET "$BASE_URL/role" \
  -H "Content-Type: application/json" | jq .
echo ""

# ===== USER ENDPOINTS =====
echo -e "${YELLOW}6. GET ALL USERS${NC}"
echo "GET /user (Protected)"
echo "---"
echo "Command (after login):"
echo "curl -X GET '$BASE_URL/user' \\"
echo "  -H 'Content-Type: application/json' \\"
echo "  -H 'Authorization: Bearer $TOKEN'"
echo ""

# ===== UPDATE USER PROFILE =====
echo -e "${YELLOW}7. UPDATE USER PROFILE${NC}"
echo "PUT /user/profile/:id (Protected)"
echo "---"
echo "Command:"
echo "curl -X PUT '$BASE_URL/user/profile/1' \\"
echo "  -H 'Content-Type: application/json' \\"
echo "  -H 'Authorization: Bearer $TOKEN' \\"
echo "  -d '{
echo \"  \\\"birthday\\\": \\\"1995-05-15\\\",
echo \"  \\\"gender\\\": \\\"Male\\\",
echo \"  \\\"address\\\": \\\"123 Main St\\\",
echo \"  \\\"phone_number\\\": \\\"+1234567890\\\",
echo \"  \\\"employment_status\\\": \\\"Employed\\\",
echo \"  \\\"company_name\\\": \\\"Tech Corp\\\",
echo \"  \\\"position\\\": \\\"Senior Developer\\\",
echo \"  \\\"bio\\\": \\\"Passionate developer\\\"
echo \"}'"
echo ""

# ===== AUTHORIZATION HEADER =====
echo -e "${GREEN}How to use Authorization Token:${NC}"
echo "---"
echo "All protected endpoints require this header:"
echo "Authorization: Bearer YOUR_TOKEN_HERE"
echo ""
echo "Example with curl:"
echo 'curl -X GET http://localhost:3000/api/user \\'
echo '  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."'
echo ""

# ===== NOTES =====
echo -e "${YELLOW}📝 IMPORTANT NOTES:${NC}"
echo "---"
echo "1. Replace TOKEN with actual token from login response"
echo "2. Password must contain: uppercase, lowercase, number, special char"
echo "3. Example valid password: SecurePass123!"
echo "4. All timestamps are in UTC"
echo "5. Token expires in 24 hours"
echo ""

# ===== SWAGGER =====
echo -e "${GREEN}🎨 Use Swagger UI for Interactive Testing:${NC}"
echo "---"
echo "Open: http://localhost:3000/api/docs"
echo ""
echo "Steps:"
echo "1. Click 'POST /auth/register' - Register a user"
echo "2. Copy the token from response"
echo "3. Click 'Authorize' button (top-right)"
echo "4. Paste: Bearer {token}"
echo "5. Click 'Authorize' - Now test protected endpoints!"
echo ""

# ===== RESPONSE EXAMPLES =====
echo -e "${YELLOW}📋 SAMPLE RESPONSES:${NC}"
echo "---"
echo ""
echo "Register Response:"
echo '{
  "message": "User registered successfully",
  "user": {
    "user_id": 1,
    "email": "john@alumni.edu",
    "first_name": "John",
    "last_name": "Doe"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}'
echo ""
echo "Login Response:"
echo '{
  "message": "Login successful",
  "user": {
    "user_id": 1,
    "email": "john@alumni.edu",
    "first_name": "John",
    "last_name": "Doe",
    "role": "User",
    "campus": "Main Campus"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}'
echo ""

echo -e "${GREEN}✅ Ready to test! 🚀${NC}"
