FROM quay.io/keycloak/keycloak:26.5.1 AS builder

# Generate keystore for SSL
RUN keytool -genkeypair -storepass password -storetype PKCS12 -keyalg RSA -keysize 2048 -dname "CN=server" -alias server -ext "SAN:c=DNS:localhost,IP:127.0.0.1" -keystore /opt/keycloak/conf/server.keystore

# Build Keycloak
RUN /opt/keycloak/bin/kc.sh build

# Copy startup scripts
COPY --chmod=755 disable-ssl.sh /opt/keycloak/bin/disable-ssl.sh
COPY --chmod=755 entrypoint.sh /opt/keycloak/bin/entrypoint.sh

FROM quay.io/keycloak/keycloak:26.5.1 AS runner

# Copy built Keycloak and scripts from builder
COPY --from=builder /opt/keycloak/ /opt/keycloak/

ENTRYPOINT ["/opt/keycloak/bin/entrypoint.sh"]
CMD ["start-dev"]
