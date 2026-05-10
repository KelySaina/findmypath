import type { FastifyInstance } from "fastify";
import { authService } from "../services/auth.service.js";
import { registerSchema, loginSchema, refreshTokenSchema } from "../schemas/auth.schema.js";

export async function authRoutes(app: FastifyInstance) {
  // POST /register
  app.post("/register", async (request, reply) => {
    const parsed = registerSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.code(400).send({ success: false, error: parsed.error.issues[0].message });
    }

    const user = await authService.register(parsed.data);
    const accessToken = app.jwt.sign({ sub: user.id, email: user.email });
    const refreshToken = await authService.createRefreshToken(user.id);

    reply.code(201).send({
      success: true,
      data: { user, accessToken, refreshToken },
    });
  });

  // POST /login
  app.post("/login", async (request, reply) => {
    const parsed = loginSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.code(400).send({ success: false, error: parsed.error.issues[0].message });
    }

    const user = await authService.login(parsed.data.email, parsed.data.password);
    const accessToken = app.jwt.sign({ sub: user.id, email: user.email });
    const refreshToken = await authService.createRefreshToken(user.id);

    reply.send({ success: true, data: { user, accessToken, refreshToken } });
  });

  // POST /refresh
  app.post("/refresh", async (request, reply) => {
    const parsed = refreshTokenSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.code(400).send({ success: false, error: "Refresh token required" });
    }

    const { user, newRefreshToken } = await authService.refreshAccessToken(parsed.data.refreshToken);
    const accessToken = app.jwt.sign({ sub: user.id, email: user.email });

    reply.send({ success: true, data: { user, accessToken, refreshToken: newRefreshToken } });
  });

  // POST /logout (authenticated)
  app.post("/logout", { preHandler: [app.authenticate] }, async (request: any, reply) => {
    await authService.revokeAllTokens(request.user.sub);
    reply.send({ success: true, message: "Logged out" });
  });
}
