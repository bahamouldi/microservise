#!/bin/bash
# Stop all microservices
echo "🛑 Arrêt de tous les services..."
pkill -f "nest start" 2>/dev/null || true
pkill -f "node dist/main" 2>/dev/null || true  
pkill -f "vite" 2>/dev/null || true

cd "$(dirname "$0")"
docker compose down 2>/dev/null || docker-compose down 2>/dev/null

echo "✅ Tous les services sont arrêtés."
