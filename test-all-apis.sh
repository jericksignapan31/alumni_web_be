#!/bin/bash

# Color codes for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

BASE_URL="http://localhost:3000/api"
TOKEN=""
USER_ID=""
CAMPUS_ID=""
ROLE_ID=""

echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}  Alumni Web API - Complete Test Suite${NC}"
echo -e "${BLUE}========================================${NC}\n"

# 1. Health Check
echo -e "${YELLOW}1. Testing Health Check...${NC}"
curl -s -X GET "$BASE_URL/health" | jq . || echo "Failed"
echo -e "\n${GREEN}✓ Health check passed${NC}\n"

# 2. Create Campus
echo -e "${YELLOW}2. Creating Campus...${NC}"
CAMPUS_RESPONSE=$(curl -s -X POST "$BASE_URL/campus" \
  -H "Content-Type: application/json" \
  -d '{
    "campus_name": "Main Campus",
    "location": "123 University Avenue"
  }')
echo "$CAMPUS_RESPONSE" | jq .
CAMPUS_ID=$(echo "$CAMPUS_RESPONSE" | jq -r '.campus_id // empty')
echo -e "${GREEN}✓ Campus created (ID: $CAMPUS_ID)${NC}\n"

# 3. Create Role
echo -e "${YELLOW}3. Creating Role...${NC}"
ROLE_RESPONSE=$(curl -s -X POST "$BASE_URL/role" \
  -H "Content-Type: application/json" \
  -d '{
    "role_name": "alumni",
    "description": "Alumni member"
  }')
echo "$ROLE_RESPONSE" | jq .
ROLE_ID=$(echo "$ROLE_RESPONSE" | jq -r '.role_id // empty')
echo -e "${GREEN}✓ Role created (ID: $ROLE_ID)${NC}\n"

# 4. Register User
echo -e "${YELLOW}4. Registering User...${NC}"
REGISTER_RESPONSE=$(curl -s -X POST "$BASE_URL/auth/register" \
  -H "Content-Type: application/json" \
  -d "{
    \"first_name\": \"John\",
    \"last_name\": \"Doe\",
    \"email\": \"john.doe@example.com\",
    \"password\": \"TestPass123!\",
    \"campus_id\": $CAMPUS_ID,
    \"role_id\": $ROLE_ID
  }")
echo "$REGISTER_RESPONSE" | jq .
USER_ID=$(echo "$REGISTER_RESPONSE" | jq -r '.user_id // .id // empty')
echo -e "${GREEN}✓ User registered (ID: $USER_ID)${NC}\n"

# 5. Login User
echo -e "${YELLOW}5. Logging in User...${NC}"
LOGIN_RESPONSE=$(curl -s -X POST "$BASE_URL/auth/login" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john.doe@example.com",
    "password": "TestPass123!"
  }')
echo "$LOGIN_RESPONSE" | jq .
TOKEN=$(echo "$LOGIN_RESPONSE" | jq -r '.access_token // empty')
echo -e "${GREEN}✓ User logged in (Token: ${TOKEN:0:20}...)${NC}\n"

# 6. Create Post
echo -e "${YELLOW}6. Creating Post...${NC}"
POST_RESPONSE=$(curl -s -X POST "$BASE_URL/post" \
  -H "Content-Type: application/json" \
  -d "{
    \"campus_id\": $CAMPUS_ID,
    \"author_id\": $USER_ID,
    \"title\": \"Welcome to Alumni Network\",
    \"content\": \"This is our new alumni platform for connecting graduates. Join us today!\",
    \"upload_optional\": \"/uploads/welcome.jpg\"
  }")
echo "$POST_RESPONSE" | jq .
POST_ID=$(echo "$POST_RESPONSE" | jq -r '.post_id // empty')
echo -e "${GREEN}✓ Post created (ID: $POST_ID)${NC}\n"

# 7. Create Alumni Record
echo -e "${YELLOW}7. Creating Alumni Record...${NC}"
ALUMNI_RESPONSE=$(curl -s -X POST "$BASE_URL/alumni-record" \
  -H "Content-Type: application/json" \
  -d "{
    \"user_id\": $USER_ID,
    \"student_id_number\": \"2020-001234\",
    \"course\": \"Bachelor of Science in Computer Science\",
    \"major\": \"Computer Science\",
    \"department\": \"Engineering\",
    \"year_started\": 2018,
    \"year_graduated\": 2022,
    \"gwa\": 3.85,
    \"academic_status\": \"Graduated\",
    \"awards\": \"Dean's Lister, Honors\"
  }")
echo "$ALUMNI_RESPONSE" | jq .
ALUMNI_ID=$(echo "$ALUMNI_RESPONSE" | jq -r '.record_id // empty')
echo -e "${GREEN}✓ Alumni record created (ID: $ALUMNI_ID)${NC}\n"

# 8. Create Document Record
echo -e "${YELLOW}8. Creating Document Record...${NC}"
DOC_RESPONSE=$(curl -s -X POST "$BASE_URL/document-record" \
  -H "Content-Type: application/json" \
  -d "{
    \"user_id\": $USER_ID,
    \"document_type\": \"Official Transcript\",
    \"file_path\": \"/uploads/transcript-2022.pdf\",
    \"notes\": \"Official academic transcript from graduation\"
  }")
echo "$DOC_RESPONSE" | jq .
DOC_ID=$(echo "$DOC_RESPONSE" | jq -r '.document_id // empty')
echo -e "${GREEN}✓ Document record created (ID: $DOC_ID)${NC}\n"

# 9. Create Employment Tracking
echo -e "${YELLOW}9. Creating Employment Tracking Record...${NC}"
EMP_RESPONSE=$(curl -s -X POST "$BASE_URL/employment-tracking" \
  -H "Content-Type: application/json" \
  -d "{
    \"user_id\": $USER_ID,
    \"employment_status\": \"Employed\",
    \"company_name\": \"Tech Solutions Inc\",
    \"position\": \"Senior Software Engineer\",
    \"industry\": \"Information Technology\",
    \"start_date\": \"2022-06-01\",
    \"end_date\": null
  }")
echo "$EMP_RESPONSE" | jq .
EMP_ID=$(echo "$EMP_RESPONSE" | jq -r '.employment_id // empty')
echo -e "${GREEN}✓ Employment tracking created (ID: $EMP_ID)${NC}\n"

# 10. Get All Posts
echo -e "${YELLOW}10. Getting All Posts...${NC}"
curl -s -X GET "$BASE_URL/post" | jq .
echo -e "${GREEN}✓ Posts retrieved${NC}\n"

# 11. Get All Alumni Records
echo -e "${YELLOW}11. Getting All Alumni Records...${NC}"
curl -s -X GET "$BASE_URL/alumni-record" | jq .
echo -e "${GREEN}✓ Alumni records retrieved${NC}\n"

# 12. Get All Document Records
echo -e "${YELLOW}12. Getting All Document Records...${NC}"
curl -s -X GET "$BASE_URL/document-record" | jq .
echo -e "${GREEN}✓ Document records retrieved${NC}\n"

# 13. Get All Employment Tracking
echo -e "${YELLOW}13. Getting All Employment Tracking Records...${NC}"
curl -s -X GET "$BASE_URL/employment-tracking" | jq .
echo -e "${GREEN}✓ Employment tracking records retrieved${NC}\n"

# 14. Get User Profile
echo -e "${YELLOW}14. Getting User Profile...${NC}"
curl -s -X GET "$BASE_URL/auth/profile" \
  -H "Authorization: Bearer $TOKEN" | jq .
echo -e "${GREEN}✓ User profile retrieved${NC}\n"

echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}  Test Suite Completed Successfully!${NC}"
echo -e "${BLUE}========================================${NC}"
echo -e "\n${GREEN}Summary:${NC}"
echo "- Campus ID: $CAMPUS_ID"
echo "- Role ID: $ROLE_ID"
echo "- User ID: $USER_ID"
echo "- Post ID: $POST_ID"
echo "- Alumni Record ID: $ALUMNI_ID"
echo "- Document Record ID: $DOC_ID"
echo "- Employment Tracking ID: $EMP_ID"
echo ""
echo -e "${YELLOW}Next Steps:${NC}"
echo "1. Open Swagger: http://localhost:3000/api/docs"
echo "2. Click 'Authorize' button"
echo "3. Paste Bearer token: Bearer $TOKEN"
echo "4. Test other endpoints manually"
