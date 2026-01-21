.PHONY: help up down restart logs clean

help:
	@echo "🔐 RBAC Keycloak Commands"
	@echo "========================="
	@echo ""
	@echo "  make up      - Start Keycloak"
	@echo "  make down    - Stop Keycloak"
	@echo "  make restart - Restart Keycloak"
	@echo "  make logs    - View logs"
	@echo "  make clean   - Stop and remove all data"

up:
	@echo "🚀 Starting PostgreSQL and Keycloak..."
	docker-compose up -d postgres_db keycloak
	@echo "⏳ Waiting for services to be ready (this may take 60s)..."
	@echo "✅ Services starting. Check logs with: make logs"

down:
	@echo "🛑 Stopping Keycloak..."
	docker-compose down

restart:
	@echo "🔄 Restarting Keycloak..."
	docker-compose restart keycloak

logs:
	@echo "📋 Keycloak logs (Ctrl+C to exit):"
	docker-compose logs -f keycloak

clean:
	@echo "🧹 Cleaning everything..."
	docker-compose down -v
	@echo "✅ Done"
