import type { FastifyInstance } from "fastify";
import { prisma } from "@findmypath/db";
import { onboardingSchema } from "../schemas/auth.schema.js";
import { getPresignedUploadUrl } from "../config/minio.js";
import env from "../config/env.js";

export async function userRoutes(app: FastifyInstance) {
  // All routes require auth
  app.addHook("preHandler", app.authenticate);

  // GET /me
  app.get("/me", async (request: any) => {
    const user = await prisma.user.findUnique({
      where: { id: request.user.sub },
      select: {
        id: true, email: true, firstName: true, lastName: true,
        avatarUrl: true, isEmailVerified: true, createdAt: true,
        profile: true,
      },
    });
    if (!user) throw Object.assign(new Error("User not found"), { statusCode: 404 });
    return { success: true, data: user };
  });

  // PUT /me
  app.put("/me", async (request: any, reply: any) => {
    const { firstName, lastName } = request.body as any;
    const user = await prisma.user.update({
      where: { id: request.user.sub },
      data: { ...(firstName && { firstName }), ...(lastName && { lastName }) },
      select: { id: true, email: true, firstName: true, lastName: true },
    });
    return { success: true, data: user };
  });

  // POST /me/onboarding
  app.post("/me/onboarding", async (request: any, reply: any) => {
    const parsed = onboardingSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.code(400).send({ success: false, error: parsed.error.issues[0].message });
    }

    // Normalize: settings page sends learningGoals, onboarding sends goals
    const data = { ...parsed.data } as any;
    if (data.learningGoals) {
      data.goals = data.learningGoals;
      delete data.learningGoals;
    }

    const profile = await prisma.profile.upsert({
      where: { userId: request.user.sub },
      update: { ...data, onboardingCompleted: true },
      create: { userId: request.user.sub, ...data, onboardingCompleted: true },
    });

    // Create initial skill assessments from known technologies (cleanup old ones first)
    await prisma.skillAssessment.deleteMany({
      where: { userId: request.user.sub, source: "ONBOARDING" },
    });
    for (const tech of parsed.data.knownTechnologies) {
      await prisma.skillAssessment.create({
        data: {
          userId: request.user.sub,
          skill: tech,
          level: parsed.data.experienceLevel as any,
          source: "ONBOARDING",
        },
      });
    }

    return { success: true, data: profile };
  });

  // GET /me/avatar-upload-url
  app.get("/me/avatar-upload-url", async (request: any) => {
    const objectName = `${request.user.sub}/avatar-${Date.now()}.jpg`;
    const url = await getPresignedUploadUrl(env.MINIO_BUCKET_AVATARS, objectName);
    return { success: true, data: { uploadUrl: url, objectName } };
  });

  // PUT /me/avatar
  app.put("/me/avatar", async (request: any) => {
    const { objectName } = request.body as any;
    const avatarUrl = `http://${env.MINIO_ENDPOINT}:${env.MINIO_PORT}/${env.MINIO_BUCKET_AVATARS}/${objectName}`;
    await prisma.user.update({ where: { id: request.user.sub }, data: { avatarUrl } });
    return { success: true, data: { avatarUrl } };
  });

  // GET /me/skills
  app.get("/me/skills", async (request: any) => {
    const skills = await prisma.skillAssessment.findMany({
      where: { userId: request.user.sub },
      orderBy: { assessedAt: "desc" },
    });
    return { success: true, data: skills };
  });
}
