import { prisma } from "@findmypath/db";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import env from "../config/env.js";

export class AuthService {
  async register(data: { email: string; password: string; firstName: string; lastName: string }) {
    const existing = await prisma.user.findUnique({ where: { email: data.email } });
    if (existing) throw Object.assign(new Error("Email already registered"), { statusCode: 409 });

    const passwordHash = await bcrypt.hash(data.password, env.BCRYPT_ROUNDS);
    const user = await prisma.user.create({
      data: {
        email: data.email,
        passwordHash,
        firstName: data.firstName,
        lastName: data.lastName,
      },
      select: { id: true, email: true, firstName: true, lastName: true, createdAt: true },
    });

    return user;
  }

  async login(email: string, password: string) {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user || !user.isActive) throw Object.assign(new Error("Invalid credentials"), { statusCode: 401 });

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) throw Object.assign(new Error("Invalid credentials"), { statusCode: 401 });

    await prisma.user.update({ where: { id: user.id }, data: { lastLoginAt: new Date() } });

    return { id: user.id, email: user.email, firstName: user.firstName, lastName: user.lastName };
  }

  async createRefreshToken(userId: string): Promise<string> {
    const token = crypto.randomBytes(64).toString("hex");
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days

    await prisma.refreshToken.create({ data: { token, userId, expiresAt } });

    // Cleanup old tokens (keep max 5 per user)
    const tokens = await prisma.refreshToken.findMany({
      where: { userId, revokedAt: null },
      orderBy: { createdAt: "desc" },
    });
    if (tokens.length > 5) {
      const toRevoke = tokens.slice(5).map((t) => t.id);
      await prisma.refreshToken.updateMany({
        where: { id: { in: toRevoke } },
        data: { revokedAt: new Date() },
      });
    }

    return token;
  }

  async refreshAccessToken(refreshToken: string) {
    const stored = await prisma.refreshToken.findUnique({
      where: { token: refreshToken },
      include: { user: { select: { id: true, email: true, firstName: true, lastName: true, isActive: true } } },
    });

    if (!stored || stored.revokedAt || stored.expiresAt < new Date() || !stored.user.isActive) {
      throw Object.assign(new Error("Invalid refresh token"), { statusCode: 401 });
    }

    // Rotate: revoke old, create new
    await prisma.refreshToken.update({ where: { id: stored.id }, data: { revokedAt: new Date() } });
    const newToken = await this.createRefreshToken(stored.userId);

    return { user: stored.user, newRefreshToken: newToken };
  }

  async revokeAllTokens(userId: string) {
    await prisma.refreshToken.updateMany({
      where: { userId, revokedAt: null },
      data: { revokedAt: new Date() },
    });
  }
}

export const authService = new AuthService();
