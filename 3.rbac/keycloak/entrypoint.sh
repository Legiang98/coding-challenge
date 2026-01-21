#!/bin/bash
set -e

# Start Keycloak in the background
/opt/keycloak/bin/kc.sh "$@" &
KC_PID=$!

# Wait for Keycloak to be ready
echo "Waiting for Keycloak to start..."
TIMEOUT=60
ELAPSED=0
until curl -sf http://localhost:8080/ > /dev/null 2>&1 || [ $ELAPSED -ge $TIMEOUT ]; do
    sleep 2
    ELAPSED=$((ELAPSED + 2))
done

if [ $ELAPSED -ge $TIMEOUT ]; then
    echo "Timeout waiting for Keycloak to start"
fi

echo "Keycloak is ready, disabling SSL requirements..."

# Run the SSL disable script
/opt/keycloak/bin/disable-ssl.sh

echo "SSL disabled for all realms"

# Bring Keycloak back to foreground
wait $KC_PID
