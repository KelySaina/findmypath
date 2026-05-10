#!/usr/bin/env bash
set -euo pipefail

# ╔══════════════════════════════════════════════════════════════╗
# ║         FindMyPath — Development Setup Script               ║
# ╚══════════════════════════════════════════════════════════════╝

GREEN='\033[0;32m'
YELLOW='\033[1;33m'
CYAN='\033[0;36m'
RED='\033[0;31m'
NC='\033[0m'

log()  { echo -e "${GREEN}✔${NC} $1"; }
warn() { echo -e "${YELLOW}⚠${NC} $1"; }
info() { echo -e "${CYAN}ℹ${NC} $1"; }
err()  { echo -e "${RED}✖${NC} $1"; }

echo ""
echo -e "${CYAN}╔══════════════════════════════════════════╗${NC}"
echo -e "${CYAN}║   FindMyPath — Dev Environment Setup     ║${NC}"
echo -e "${CYAN}╚══════════════════════════════════════════╝${NC}"
echo ""

# ── Check prerequisites ──
check_cmd() {
  if ! command -v "$1" &>/dev/null; then
    err "$1 is not installed. Please install it first."
    exit 1
  fi
  log "$1 found"
}

info "Checking prerequisites..."
check_cmd docker
check_cmd node
check_cmd npm

DOCKER_RUNNING=$(docker info &>/dev/null && echo "yes" || echo "no")
if [ "$DOCKER_RUNNING" != "yes" ]; then
  err "Docker daemon is not running. Please start Docker first."
  exit 1
fi
log "Docker daemon running"

# ── .env file ──
if [ ! -f .env ]; then
  if [ -f .env.example ]; then
    cp .env.example .env
    log "Created .env from .env.example"
  else
    cat > .env <<'EOF'
POSTGRES_USER=findmypath
POSTGRES_PASSWORD=findmypath_secret_2026
POSTGRES_DB=findmypath
POSTGRES_PORT=5433
REDIS_PASSWORD=redis_secret_2026
REDIS_PORT=6379
MINIO_ROOT_USER=findmypath_minio
MINIO_ROOT_PASSWORD=minio_secret_2026
MINIO_PORT=9000
MINIO_CONSOLE_PORT=9001
JWT_SECRET=dev_jwt_secret_change_me_in_production
JWT_ACCESS_EXPIRY=15m
JWT_REFRESH_EXPIRY=7d
BCRYPT_ROUNDS=10
API_PORT=4000
WEB_PORT=3000
RATE_LIMIT_MAX=100
RATE_LIMIT_WINDOW_MS=60000
EOF
    log "Created default .env file"
  fi
else
  log ".env already exists"
fi

# ── Install dependencies ──
info "Installing npm dependencies..."
npm install
log "Dependencies installed"

# ── Start infrastructure containers ──
info "Starting Docker containers (postgres, redis, minio)..."
docker compose up -d postgres redis minio minio-init
log "Infrastructure containers started"

# ── Wait for Postgres ──
info "Waiting for PostgreSQL to be ready..."
RETRIES=30
until docker compose exec -T postgres pg_isready -U findmypath &>/dev/null || [ $RETRIES -eq 0 ]; do
  RETRIES=$((RETRIES - 1))
  sleep 1
done
if [ $RETRIES -eq 0 ]; then
  err "PostgreSQL failed to start. Check: docker compose logs postgres"
  exit 1
fi
log "PostgreSQL is ready"

# ── Generate Prisma client ──
info "Generating Prisma client..."
npx prisma generate --schema=packages/db/prisma/schema.prisma
log "Prisma client generated"

# ── Run migrations ──
info "Running database migrations..."
npx prisma migrate deploy --schema=packages/db/prisma/schema.prisma
log "Migrations applied"

# ── Seed database ──
info "Seeding database..."
npx --workspace=packages/db tsx prisma/seed.ts
log "Database seeded"

# ── Start API + Web ──
info "Starting API and Web containers..."
docker compose up -d api web
log "All containers started"

# ── Wait for API health ──
info "Waiting for API to be healthy (this may take a minute on first run)..."
RETRIES=60
until curl -sf http://localhost:${API_PORT:-4000}/health &>/dev/null || [ $RETRIES -eq 0 ]; do
  RETRIES=$((RETRIES - 1))
  sleep 3
done
if [ $RETRIES -eq 0 ]; then
  warn "API health check timed out — it may still be starting. Check: docker compose logs api"
else
  log "API is healthy"
fi

echo ""
echo -e "${GREEN}╔══════════════════════════════════════════╗${NC}"
echo -e "${GREEN}║       Dev environment is ready! 🚀       ║${NC}"
echo -e "${GREEN}╚══════════════════════════════════════════╝${NC}"
echo ""
echo -e "  ${CYAN}Web:${NC}            http://localhost:${WEB_PORT:-3000}"
echo -e "  ${CYAN}API:${NC}            http://localhost:${API_PORT:-4000}"
echo -e "  ${CYAN}API Health:${NC}     http://localhost:${API_PORT:-4000}/health"
echo -e "  ${CYAN}MinIO Console:${NC}  http://localhost:${MINIO_CONSOLE_PORT:-9001}"
echo ""
echo -e "  ${YELLOW}Useful commands:${NC}"
echo -e "    docker compose logs -f api     # API logs"
echo -e "    docker compose logs -f web     # Web logs"
echo -e "    docker compose ps              # Container status"
echo -e "    docker compose down            # Stop everything"
echo ""
