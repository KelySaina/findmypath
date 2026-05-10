import Fastify from "fastify";
import cors from "@fastify/cors";
import helmet from "@fastify/helmet";
import rateLimit from "@fastify/rate-limit";
import jwt from "@fastify/jwt";
import multipart from "@fastify/multipart";
import websocket from "@fastify/websocket";
import env from "./config/env.js";
import { redis } from "./config/redis.js";
import { authRoutes } from "./routes/auth.routes.js";
import { userRoutes } from "./routes/user.routes.js";
import { roadmapRoutes } from "./routes/roadmap.routes.js";
import { learningPathRoutes } from "./routes/learning-path.routes.js";
import { registerWebSocket, getConnectedCount } from "./realtime/ws.js";

const app = Fastify({
  logger: {
    level: env.NODE_ENV === "development" ? "info" : "warn",
    transport: env.NODE_ENV === "development" ? { target: "pino-pretty" } : undefined,
  },
  trustProxy: true,
});

// ── Plugins ──
await app.register(cors, {
  origin: env.NODE_ENV === "development" ? true : ["http://localhost:3000"],
  credentials: true,
});

await app.register(helmet, { contentSecurityPolicy: false });

await app.register(rateLimit, {
  max: env.RATE_LIMIT_MAX,
  timeWindow: env.RATE_LIMIT_WINDOW_MS,
  redis,
});

await app.register(jwt, {
  secret: env.JWT_SECRET,
  sign: { expiresIn: env.JWT_ACCESS_EXPIRY },
});

await app.register(multipart, {
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
});

await app.register(websocket);

// ── Decorators ──
app.decorate("authenticate", async function (request: any, reply: any) {
  try {
    await request.jwtVerify();
  } catch {
    reply.code(401).send({ success: false, error: "Unauthorized" });
  }
});

// ── Health check ──
app.get("/health", async () => ({
  status: "ok",
  timestamp: new Date().toISOString(),
  uptime: process.uptime(),
  wsConnections: getConnectedCount(),
}));

// ── WebSocket (realtime) ──
await registerWebSocket(app);

// ── Routes ──
await app.register(authRoutes, { prefix: "/api/v1/auth" });
await app.register(userRoutes, { prefix: "/api/v1/users" });
await app.register(roadmapRoutes, { prefix: "/api/v1/roadmaps" });
await app.register(learningPathRoutes, { prefix: "/api/v1/paths" });

// ── Error handler ──
app.setErrorHandler((error: any, _request, reply) => {
  app.log.error(error);
  const statusCode = error.statusCode || 500;
  reply.code(statusCode).send({
    success: false,
    error: env.NODE_ENV === "production" && statusCode === 500
      ? "Internal Server Error"
      : error.message,
  });
});

// ── Start ──
try {
  await app.listen({ port: env.API_PORT, host: env.API_HOST });
  console.log(`🚀 FindMyPath API running at http://${env.API_HOST}:${env.API_PORT}`);
} catch (err) {
  app.log.error(err);
  process.exit(1);
}
