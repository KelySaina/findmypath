#!/usr/bin/env bash
set -euo pipefail

# ╔══════════════════════════════════════════════════════════════╗
# ║        FindMyPath — Production Setup Script                 ║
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

COMPOSE="docker compose -f docker-compose.prod.yml --env-file .env.production"

echo ""
echo -e "${CYAN}╔══════════════════════════════════════════╗${NC}"
echo -e "${CYAN}║  FindMyPath — Production Deployment      ║${NC}"
echo -e "${CYAN}╚══════════════════════════════════════════╝${NC}"
echo ""

# ── Check prerequisites ──
check_cmd() {
  if ! command -v "$1" &>/dev/null; then
    err "$1 is not installed."
    exit 1
  fi
  log "$1 found"
}

info "Checking prerequisites..."
check_cmd docker

DOCKER_RUNNING=$(docker info &>/dev/null && echo "yes" || echo "no")
if [ "$DOCKER_RUNNING" != "yes" ]; then
  err "Docker daemon is not running."
  exit 1
fi
log "Docker daemon running"

# ── .env.production file ──
if [ ! -f .env.production ]; then
  if [ -f .env.production.example ]; then
    cp .env.production.example .env.production
    warn "Created .env.production from template. Please edit it with real values!"
    echo ""
    echo -e "  ${YELLOW}Required:${NC}"
    echo -e "    - POSTGRES_PASSWORD    (strong password)"
    echo -e "    - REDIS_PASSWORD       (strong password)"
    echo -e "    - MINIO_ROOT_PASSWORD  (strong password)"
    echo -e "    - JWT_SECRET           (run: openssl rand -base64 64)"
    echo -e "    - NEXT_PUBLIC_API_URL  (your domain, e.g. https://findmypath.app)"
    echo ""
    read -p "  Edit .env.production now? [Y/n] " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Nn]$ ]]; then
      ${EDITOR:-nano} .env.production
    fi
  else
    err "No .env.production or .env.production.example found."
    exit 1
  fi
fi

# ── Validate critical env vars ──
source .env.production
MISSING=0
for var in POSTGRES_PASSWORD REDIS_PASSWORD MINIO_ROOT_PASSWORD JWT_SECRET NEXT_PUBLIC_API_URL; do
  val="${!var:-}"
  if [ -z "$val" ] || [[ "$val" == *"CHANGE_ME"* ]]; then
    err "$var is not set or still has placeholder value"
    MISSING=1
  fi
done
if [ $MISSING -eq 1 ]; then
  err "Fix the above in .env.production before continuing."
  exit 1
fi
log "Environment variables validated"

# ── Build images ──
info "Building production Docker images..."
$COMPOSE build --no-cache
log "Images built"

# ── Start infrastructure first ──
info "Starting infrastructure (postgres, redis, minio)..."
$COMPOSE up -d postgres redis minio minio-init
log "Infrastructure started"

# ── Wait for Postgres ──
info "Waiting for PostgreSQL..."
RETRIES=30
until $COMPOSE exec -T postgres pg_isready -U "${POSTGRES_USER:-findmypath}" &>/dev/null || [ $RETRIES -eq 0 ]; do
  RETRIES=$((RETRIES - 1))
  sleep 2
done
if [ $RETRIES -eq 0 ]; then
  err "PostgreSQL failed to start. Check: $COMPOSE logs postgres"
  exit 1
fi
log "PostgreSQL is ready"

# ── Start API (runs migrations on boot) ──
info "Starting API (will run migrations on startup)..."
$COMPOSE up -d api
log "API container started"

# ── Wait for API health ──
info "Waiting for API to be healthy..."
RETRIES=30
until $COMPOSE exec -T api wget -qO- http://localhost:4000/health &>/dev/null || [ $RETRIES -eq 0 ]; do
  RETRIES=$((RETRIES - 1))
  sleep 3
done
if [ $RETRIES -eq 0 ]; then
  warn "API health check timed out. Check: $COMPOSE logs api"
else
  log "API is healthy"
fi

# ── Seed (first time only) ──
read -p "  Seed the database? (first deploy only) [y/N] " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
  info "Seeding database..."
  $COMPOSE exec api sh -c "npx --workspace=packages/db tsx prisma/seed.ts" || warn "Seed may have partially failed, check logs"
  log "Database seeded"
fi

# ── Start Web + Nginx ──
info "Starting Web and Nginx..."
$COMPOSE up -d web nginx
log "All services started"

# ── Final status ──
echo ""
$COMPOSE ps
echo ""

echo -e "${GREEN}╔══════════════════════════════════════════╗${NC}"
echo -e "${GREEN}║     Production deployment complete! 🚀   ║${NC}"
echo -e "${GREEN}╚══════════════════════════════════════════╝${NC}"
echo ""
echo -e "  ${CYAN}App:${NC}       ${NEXT_PUBLIC_API_URL}"
echo -e "  ${CYAN}Health:${NC}    ${NEXT_PUBLIC_API_URL}/health"
echo ""
echo -e "  ${YELLOW}Next steps:${NC}"
echo -e "    1. Set up SSL with Let's Encrypt:"
echo -e "       certbot certonly --standalone -d yourdomain.com"
echo -e "       cp /etc/letsencrypt/live/yourdomain.com/fullchain.pem nginx/certs/"
echo -e "       cp /etc/letsencrypt/live/yourdomain.com/privkey.pem nginx/certs/"
echo -e "       Uncomment SSL section in nginx/nginx.conf"
echo -e "       $COMPOSE restart nginx"
echo -e ""
echo -e "    2. Monitor:"
echo -e "       $COMPOSE logs -f"
echo -e "       $COMPOSE ps"
echo ""
