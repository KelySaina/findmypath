import { prisma } from "@findmypath/db";
import { cacheGet, cacheSet } from "../config/redis.js";

export class RoadmapService {
  async getAll(filters?: { category?: string; targetProfile?: string; difficulty?: string }) {
    const cacheKey = `roadmaps:${JSON.stringify(filters || {})}`;
    const cached = await cacheGet<any[]>(cacheKey);
    if (cached) return cached;

    const where: any = { isActive: true };
    if (filters?.category) where.category = filters.category;
    if (filters?.targetProfile) where.targetProfile = filters.targetProfile;
    if (filters?.difficulty) where.difficulty = filters.difficulty;

    const roadmaps = await prisma.roadmap.findMany({
      where,
      orderBy: { sortOrder: "asc" },
      include: { _count: { select: { topics: true } } },
    });

    const result = roadmaps.map((r) => ({
      id: r.id,
      slug: r.slug,
      title: r.title,
      description: r.description,
      category: r.category,
      targetProfile: r.targetProfile,
      difficulty: r.difficulty,
      estimatedHours: r.estimatedHours,
      iconUrl: r.iconUrl,
      topicCount: r._count.topics,
    }));

    await cacheSet(cacheKey, result, 600); // 10min cache
    return result;
  }

  async getBySlug(slug: string) {
    const cacheKey = `roadmap:${slug}`;
    const cached = await cacheGet(cacheKey);
    if (cached) return cached;

    const roadmap = await prisma.roadmap.findUnique({
      where: { slug, isActive: true },
      include: {
        topics: {
          where: { parentId: null },
          orderBy: { sortOrder: "asc" },
          include: {
            children: {
              orderBy: { sortOrder: "asc" },
              include: {
                children: { orderBy: { sortOrder: "asc" } },
              },
            },
          },
        },
      },
    });

    if (!roadmap) throw Object.assign(new Error("Roadmap not found"), { statusCode: 404 });

    await cacheSet(cacheKey, roadmap, 600);
    return roadmap;
  }

  async getTopicsByProfile(targetProfile: string, experienceLevel: string) {
    const roadmaps = await prisma.roadmap.findMany({
      where: { targetProfile: targetProfile as any, isActive: true },
      include: {
        topics: {
          orderBy: { sortOrder: "asc" },
          where: experienceLevel === "BEGINNER"
            ? { difficulty: "BEGINNER" }
            : experienceLevel === "INTERMEDIATE"
              ? { difficulty: { in: ["BEGINNER", "INTERMEDIATE"] } }
              : undefined,
        },
      },
    });
    return roadmaps;
  }
}

export const roadmapService = new RoadmapService();
