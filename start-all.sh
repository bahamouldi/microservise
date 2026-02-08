#!/bin/bash
#═══════════════════════════════════════════════════════════════
#  🎬 Cinema Microservices — Full Startup Script
#═══════════════════════════════════════════════════════════════
set -e
cd "$(dirname "$0")"

RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
PURPLE='\033[0;35m'
NC='\033[0m'

log() { echo -e "${BLUE}[$(date +%H:%M:%S)]${NC} $1"; }
ok()  { echo -e "${GREEN}  ✅ $1${NC}"; }
warn(){ echo -e "${YELLOW}  ⚠️  $1${NC}"; }
err() { echo -e "${RED}  ❌ $1${NC}"; }

echo ""
echo -e "${PURPLE}╔═══════════════════════════════════════════════════════╗${NC}"
echo -e "${PURPLE}║     🎬  Cinema Microservices — Full Launch           ║${NC}"
echo -e "${PURPLE}╠═══════════════════════════════════════════════════════╣${NC}"
echo -e "${PURPLE}║  Auth Service       → http://localhost:3000          ║${NC}"
echo -e "${PURPLE}║  Film Service       → http://localhost:3001          ║${NC}"
echo -e "${PURPLE}║  Cinema Service     → http://localhost:3002          ║${NC}"
echo -e "${PURPLE}║  Booking Service    → http://localhost:3004          ║${NC}"
echo -e "${PURPLE}║  API Gateway        → http://localhost:3005          ║${NC}"
echo -e "${PURPLE}║  Frontend (React)   → http://localhost:5173          ║${NC}"
echo -e "${PURPLE}╚═══════════════════════════════════════════════════════╝${NC}"
echo ""

# ── 1. Kill old processes ────────────────────────────────────
log "🧹 Nettoyage des anciens processus..."
pkill -f "nest start" 2>/dev/null || true
pkill -f "node dist/main" 2>/dev/null || true
pkill -f "vite" 2>/dev/null || true
sleep 1
ok "Processus nettoyés"

# ── 2. Start PostgreSQL via Docker ───────────────────────────
log "🐘 Démarrage des bases PostgreSQL (Docker)..."
docker compose up -d 2>/dev/null || docker-compose up -d 2>/dev/null
ok "Bases de données démarrées"

log "⏳ Attente de PostgreSQL..."
sleep 5

# Wait for all DBs to be ready
for port in 5440 5441 5442 5443; do
  for i in $(seq 1 30); do
    if pg_isready -h localhost -p $port -q 2>/dev/null; then
      break
    fi
    sleep 1
  done
done
ok "Toutes les bases PostgreSQL sont prêtes"

# ── 3. Install dependencies ─────────────────────────────────
log "📦 Installation des dépendances..."

for svc in median film-service cinema-service booking-service api-gateway frontend; do
  if [ ! -d "$svc/node_modules" ]; then
    log "  📦 npm install dans $svc..."
    (cd "$svc" && npm install --legacy-peer-deps 2>&1 | tail -1)
    ok "$svc installé"
  else
    ok "$svc (node_modules existe déjà)"
  fi
done

# ── 4. Add dotenv to booking-service if missing ──────────────
(cd booking-service && npm ls dotenv 2>/dev/null || npm install dotenv --save 2>/dev/null)

# ── 5. Generate Prisma clients & run migrations ─────────────
log "🗄️  Prisma: generate + migrate..."

# Auth (median)
log "  → median (Auth Service)..."
(cd median && npx prisma generate 2>&1 | tail -1 && npx prisma migrate deploy 2>&1 | tail -1)
ok "median DB migrated"

# Film
log "  → film-service..."
(cd film-service && npx prisma generate 2>&1 | tail -1 && npx prisma migrate deploy 2>&1 | tail -1)
ok "film-service DB migrated"

# Cinema
log "  → cinema-service..."
(cd cinema-service && npx prisma generate 2>&1 | tail -1 && npx prisma migrate deploy 2>&1 | tail -1)
ok "cinema-service DB migrated"

# Booking
log "  → booking-service..."
(cd booking-service && npx prisma generate 2>&1 | tail -1 && npx prisma migrate deploy 2>&1 | tail -1)
ok "booking-service DB migrated"

# ── 6. Seed the auth database ───────────────────────────────
log "🌱 Seeding auth database..."
(cd median && npx prisma db seed 2>&1 | tail -3) || warn "Seed may have already been applied"

# ── 7. Start all services ───────────────────────────────────
log "🚀 Démarrage de tous les services..."

mkdir -p logs

# Auth Service (port 3000)
log "  → Auth Service (port 3000)..."
(cd median && npm run start:dev > ../logs/auth.log 2>&1 &)

# Film Service (port 3001)
log "  → Film Service (port 3001)..."
(cd film-service && npm run start:dev > ../logs/film.log 2>&1 &)

# Cinema Service (port 3002)
log "  → Cinema Service (port 3002)..."
(cd cinema-service && npm run start:dev > ../logs/cinema.log 2>&1 &)

# Booking Service (port 3004)
log "  → Booking Service (port 3004)..."
(cd booking-service && npm run start:dev > ../logs/booking.log 2>&1 &)

# Wait for microservices to boot
log "⏳ Attente du démarrage des microservices (15s)..."
sleep 15

# API Gateway (port 3005)
log "  → API Gateway (port 3005)..."
(cd api-gateway && npm run start:dev > ../logs/gateway.log 2>&1 &)

# Frontend (port 5173)
log "  → Frontend React (port 5173)..."
(cd frontend && npx vite --host > ../logs/frontend.log 2>&1 &)

sleep 5

echo ""
echo -e "${GREEN}╔═══════════════════════════════════════════════════════╗${NC}"
echo -e "${GREEN}║          🎉  TOUT EST DÉMARRÉ !                      ║${NC}"
echo -e "${GREEN}╠═══════════════════════════════════════════════════════╣${NC}"
echo -e "${GREEN}║                                                       ║${NC}"
echo -e "${GREEN}║  🌐 Frontend:   http://localhost:5173                 ║${NC}"
echo -e "${GREEN}║  🚪 Gateway:    http://localhost:3005/api-docs        ║${NC}"
echo -e "${GREEN}║  🔐 Auth:       http://localhost:3000/api             ║${NC}"
echo -e "${GREEN}║  🎞️  Film:       http://localhost:3001/api-docs        ║${NC}"
echo -e "${GREEN}║  🏛️  Cinema:     http://localhost:3002/api-docs        ║${NC}"
echo -e "${GREEN}║  🎫 Booking:    http://localhost:3004/api-docs        ║${NC}"
echo -e "${GREEN}║                                                       ║${NC}"
echo -e "${GREEN}║  Login: admin / admin123                              ║${NC}"
echo -e "${GREEN}║  Logs:  tail -f logs/*.log                            ║${NC}"
echo -e "${GREEN}║                                                       ║${NC}"
echo -e "${GREEN}╚═══════════════════════════════════════════════════════╝${NC}"
echo ""

# Keep running
wait
