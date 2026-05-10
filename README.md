# 🧭 FindMyPath

> Tailor-made IT learning roadmaps — personalized for every developer.

## Architecture

```
findMyPath/
├── apps/
│   ├── api/          # Fastify REST API (Node.js)
│   └── web/          # Next.js 15 frontend (React 19)
├── packages/
│   ├── db/           # Prisma schema, client, seeds
│   └── shared/       # Shared types, constants
├── docker-compose.yml
└── package.json      # npm workspaces root
```

## Stack

| Layer      | Technology                        |
|------------|-----------------------------------|
| Frontend   | Next.js 15, React 19, Tailwind    |
| Backend    | Fastify 5, Zod validation         |
| Database   | PostgreSQL 16                     |
| Cache      | Redis 7                           |
| Storage    | MinIO (S3-compatible)             |
| ORM        | Prisma 6                          |
| Auth       | JWT (access + refresh tokens)     |
| Monorepo   | npm workspaces + Turborepo        |

## Quick Start

```bash
# 1. Clone & enter
cd findMyPath

# 2. Copy env
cp .env.example .env

# 3. Start infrastructure (Postgres, Redis, MinIO)
docker compose up -d postgres redis minio minio-init

# 4. Install dependencies
npm install

# 5. Generate Prisma client & run migrations
npm run db:generate
npx --workspace=packages/db prisma migrate dev --name init

# 6. Seed the database
npm run db:seed

# 7. Start dev servers
npm run dev
```

API: http://localhost:4000
Web: http://localhost:3000
MinIO Console: http://localhost:9001

## API Endpoints

### Auth
- `POST /api/v1/auth/register` — Create account
- `POST /api/v1/auth/login` — Login
- `POST /api/v1/auth/refresh` — Refresh access token
- `POST /api/v1/auth/logout` — Revoke tokens (auth required)

### User
- `GET /api/v1/users/me` — Get profile
- `PUT /api/v1/users/me` — Update profile
- `POST /api/v1/users/me/onboarding` — Complete onboarding
- `GET /api/v1/users/me/skills` — Get skill assessments

### Roadmaps
- `GET /api/v1/roadmaps` — List roadmaps (filterable)
- `GET /api/v1/roadmaps/:slug` — Get roadmap with topic tree
- `GET /api/v1/roadmaps/profile/:profile` — Roadmaps by IT profile

### Learning Paths
- `POST /api/v1/paths` — Generate personalized path
- `GET /api/v1/paths` — List user's paths
- `GET /api/v1/paths/:id` — Path detail with nodes
- `PATCH /api/v1/paths/:id` — Update path status
- `PATCH /api/v1/paths/:id/nodes/:nodeId` — Update node progress

## Full Docker Setup

```bash
# Build and run everything
docker compose up -d --build
```
