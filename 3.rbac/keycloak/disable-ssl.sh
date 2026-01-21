#!/bin/bash

# Configure kcadm
/opt/keycloak/bin/kcadm.sh config credentials \
  --server http://localhost:8080 \
  --realm master \
  --user ${KEYCLOAK_ADMIN:-admin} \
  --password ${KEYCLOAK_ADMIN_PASSWORD:-admin}

# Disable SSL for master realm
echo "Disabling SSL for master realm..."
/opt/keycloak/bin/kcadm.sh update realms/master -s sslRequired=NONE

# Disable SSL for rbac-lab realm (if it exists)
echo "Disabling SSL for rbac-lab realm..."
/opt/keycloak/bin/kcadm.sh update realms/rbac-lab -s sslRequired=NONE 2>/dev/null || echo "rbac-lab realm not found yet"

echo "SSL requirements disabled"
