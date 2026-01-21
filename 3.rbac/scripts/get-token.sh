#!/bin/bash

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}  Keycloak Token Request Script${NC}"
echo -e "${BLUE}========================================${NC}"
echo ""

# Configuration
KEYCLOAK_URL="http://localhost:8080"
REALM="rbac-lab"
CLIENT_ID="backend-client"
CLIENT_SECRET="backend-client-secret-change-in-production"

# Check if username and password are provided
if [ $# -eq 0 ]; then
    echo -e "${YELLOW}Usage:${NC}"
    echo "  $0 <username> <password>"
    echo ""
    echo -e "${YELLOW}Examples:${NC}"
    echo "  $0 testuser password123    # Regular user"
    echo "  $0 testadmin admin123      # Admin user"
    echo ""
    exit 1
fi

USERNAME=$1
PASSWORD=$2

echo -e "${BLUE}Requesting token for user:${NC} $USERNAME"
echo ""

# Request token
RESPONSE=$(curl -s -X POST \
  "${KEYCLOAK_URL}/realms/${REALM}/protocol/openid-connect/token" \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "client_id=${CLIENT_ID}" \
  -d "client_secret=${CLIENT_SECRET}" \
  -d "grant_type=password" \
  -d "username=${USERNAME}" \
  -d "password=${PASSWORD}")

# Check if request was successful
if echo "$RESPONSE" | grep -q "access_token"; then
    # Extract tokens
    ACCESS_TOKEN=$(echo $RESPONSE | grep -o '"access_token":"[^"]*' | cut -d'"' -f4)
    REFRESH_TOKEN=$(echo $RESPONSE | grep -o '"refresh_token":"[^"]*' | cut -d'"' -f4)
    EXPIRES_IN=$(echo $RESPONSE | grep -o '"expires_in":[0-9]*' | cut -d':' -f2)
    
    echo -e "${GREEN}✓ Token obtained successfully!${NC}"
    echo ""
    echo -e "${BLUE}Access Token (expires in ${EXPIRES_IN}s):${NC}"
    echo "$ACCESS_TOKEN"
    echo ""
    echo -e "${BLUE}Refresh Token:${NC}"
    echo "$REFRESH_TOKEN"
    echo ""
    
    # Save to file
    echo "$ACCESS_TOKEN" > .token
    echo -e "${GREEN}✓ Access token saved to .token file${NC}"
    echo ""
    
    # Test endpoints
    echo -e "${BLUE}========================================${NC}"
    echo -e "${BLUE}  Testing Endpoints${NC}"
    echo -e "${BLUE}========================================${NC}"
    echo ""
    
    echo -e "${YELLOW}1. Testing /public (no auth):${NC}"
    curl -s http://localhost:3000/public | jq '.'
    echo ""
    
    echo -e "${YELLOW}2. Testing /user (with token):${NC}"
    curl -s -H "Authorization: Bearer $ACCESS_TOKEN" http://localhost:3000/user | jq '.'
    echo ""
    
    echo -e "${YELLOW}3. Testing /admin (with token):${NC}"
    curl -s -H "Authorization: Bearer $ACCESS_TOKEN" http://localhost:3000/admin | jq '.'
    echo ""
    
else
    echo -e "${YELLOW}✗ Failed to obtain token${NC}"
    echo ""
    echo -e "${YELLOW}Response:${NC}"
    echo "$RESPONSE" | jq '.'
    exit 1
fi
