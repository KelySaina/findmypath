import { prisma } from "@findmypath/db";
import type { ExperienceLevel, ITProfile } from "@findmypath/shared";
import { cacheDel } from "../config/redis.js";
import { broadcast } from "../realtime/ws.js";

export class LearningPathService {
  async generatePath(userId: string, roadmapSlug: string) {
    const profile = await prisma.profile.findUnique({ where: { userId } });
    if (!profile || !profile.onboardingCompleted) {
      throw Object.assign(new Error("Complete onboarding first"), { statusCode: 400 });
    }

    const roadmap = await prisma.roadmap.findUnique({
      where: { slug: roadmapSlug },
    });
    if (!roadmap) throw Object.assign(new Error("Roadmap not found"), { statusCode: 404 });

    // Get ALL topics for this roadmap (flat list from DB)
    const allTopics = await prisma.roadmapTopic.findMany({
      where: { roadmapId: roadmap.id },
      orderBy: { sortOrder: "asc" },
    });

    // Only include leaf topics (those that have no children in the list)
    const topicIdsWithChildren = new Set<string>(
      allTopics.filter((t: typeof allTopics[number]) => t.parentId).map((t: typeof allTopics[number]) => t.parentId as string)
    );
    const leafTopics = allTopics.filter((t: typeof allTopics[number]) => !topicIdsWithChildren.has(t.id));

    // Filter based on user's known technologies
    const knownTechs = new Set<string>(profile.knownTechnologies.map((t: string) => t.toLowerCase()));

    // Determine which difficulty levels to include based on user level
    const difficultyMap: Record<string, string[]> = {
      BEGINNER: ["BEGINNER"],
      INTERMEDIATE: ["BEGINNER", "INTERMEDIATE"],
      ADVANCED: ["BEGINNER", "INTERMEDIATE", "ADVANCED"],
    };
    const allowedDifficulties = difficultyMap[profile.experienceLevel] || ["BEGINNER", "INTERMEDIATE", "ADVANCED"];

    const filteredTopics = leafTopics.filter((topic: typeof allTopics[number]) => {
      // Filter by difficulty level
      if (!allowedDifficulties.includes(topic.difficulty)) return false;

      // Skip topics user already knows (only if ALL tags match known techs)
      const topicTags = topic.tags || [];
      const allTagsKnown = topicTags.length > 0 && topicTags.every((tag: string) => knownTechs.has(tag.toLowerCase()));
      if (allTagsKnown) return false;

      return true;
    });

    // Calculate estimated weeks
    const totalMinutes = filteredTopics.reduce((sum: number, t: typeof allTopics[number]) => sum + t.estimatedMinutes, 0);
    const weeklyMinutes = profile.weeklyHoursAvailable * 60;
    const estimatedWeeks = Math.ceil(totalMinutes / weeklyMinutes);

    // Create learning path
    const path = await prisma.learningPath.create({
      data: {
        userId,
        roadmapId: roadmap.id,
        title: `${roadmap.title} — Personalized Path`,
        description: `Tailored for ${profile.experienceLevel.toLowerCase()} level, targeting ${profile.targetRole}`,
        currentLevel: profile.experienceLevel as any,
        targetLevel: "ADVANCED" as any,
        estimatedWeeks,
        nodes: {
          create: filteredTopics.map((topic: typeof allTopics[number], index: number) => ({
            roadmapTopicId: topic.id,
            sortOrder: index,
            status: "NOT_STARTED" as const,
          })),
        },
      },
      include: {
        nodes: {
          include: { roadmapTopic: true },
          orderBy: { sortOrder: "asc" },
        },
        roadmap: true,
      },
    });

    return path;
  }

  async getUserPaths(userId: string, status?: string) {
    const where: any = { userId };
    if (status) where.status = status;

    return prisma.learningPath.findMany({
      where,
      include: {
        roadmap: { select: { slug: true, title: true, iconUrl: true, category: true } },
        _count: { select: { nodes: true } },
        nodes: { select: { status: true } },
      },
      orderBy: { updatedAt: "desc" },
    });
  }

  async getPathDetail(pathId: string, userId: string) {
    const path = await prisma.learningPath.findFirst({
      where: { id: pathId, userId },
      include: {
        roadmap: true,
        nodes: {
          include: { roadmapTopic: { include: { parent: { select: { id: true, title: true, slug: true, description: true, sortOrder: true } } } } },
          orderBy: { sortOrder: "asc" },
        },
      },
    });
    if (!path) throw Object.assign(new Error("Path not found"), { statusCode: 404 });
    return path;
  }

  async updateNodeStatus(pathId: string, nodeId: string, userId: string, status: string, notes?: string) {
    // Verify ownership
    const path = await prisma.learningPath.findFirst({ where: { id: pathId, userId } });
    if (!path) throw Object.assign(new Error("Path not found"), { statusCode: 404 });

    // Fetch current node to check existing startedAt
    const currentNode = await prisma.pathNode.findUnique({ where: { id: nodeId } });
    if (!currentNode) throw Object.assign(new Error("Node not found"), { statusCode: 404 });

    const now = new Date();
    const updateData: any = { status };

    if (status === "IN_PROGRESS" && !currentNode.startedAt) updateData.startedAt = now;
    if (status === "COMPLETED") updateData.completedAt = now;
    if (notes !== undefined) updateData.personalNotes = notes;

    const node = await prisma.pathNode.update({
      where: { id: nodeId },
      data: updateData,
      include: { roadmapTopic: { select: { title: true, slug: true } } },
    });

    // Recalculate path progress
    const allNodes = await prisma.pathNode.findMany({ where: { learningPathId: pathId } });
    const completed = allNodes.filter((n: any) => n.status === "COMPLETED" || n.status === "SKIPPED").length;
    const progressPercent = Math.round((completed / allNodes.length) * 100);

    const pathUpdate: any = { progressPercent };
    if (progressPercent === 100) {
      pathUpdate.status = "COMPLETED";
      pathUpdate.completedAt = now;
    }

    await prisma.learningPath.update({ where: { id: pathId }, data: pathUpdate });

    // Invalidate caches
    await cacheDel(`user:${userId}:paths`);

    // Broadcast realtime progress update
    broadcast(userId, {
      type: "PROGRESS_UPDATE",
      payload: {
        pathId,
        nodeId,
        nodeTitle: (node as any).roadmapTopic?.title,
        status,
        progressPercent,
        completedNodes: completed,
        totalNodes: allNodes.length,
        timestamp: now.toISOString(),
      },
    });

    return node;
  }

  async advanceLevel(pathId: string, userId: string) {
    const path = await prisma.learningPath.findFirst({
      where: { id: pathId, userId },
      include: { nodes: true, roadmap: true },
    });
    if (!path) throw Object.assign(new Error("Path not found"), { statusCode: 404 });

    const levelOrder: string[] = ["BEGINNER", "INTERMEDIATE", "ADVANCED"];
    const currentIdx = levelOrder.indexOf(path.currentLevel);
    if (currentIdx >= levelOrder.length - 1) {
      throw Object.assign(new Error("Already at maximum level"), { statusCode: 400 });
    }

    // Check all current nodes completed/skipped
    const incomplete = path.nodes.filter((n: any) => n.status !== "COMPLETED" && n.status !== "SKIPPED");
    if (incomplete.length > 0) {
      throw Object.assign(new Error(`Complete all current topics first (${incomplete.length} remaining)`), { statusCode: 400 });
    }

    const nextLevel = levelOrder[currentIdx + 1] as string;

    // Get all topics for this roadmap
    const allTopics = await prisma.roadmapTopic.findMany({
      where: { roadmapId: path.roadmapId },
      orderBy: { sortOrder: "asc" },
    });

    // Find leaf topics
    const parentIds = new Set<string>(
      allTopics.filter((t: typeof allTopics[number]) => t.parentId).map((t: typeof allTopics[number]) => t.parentId as string)
    );
    const leafTopics = allTopics.filter((t: typeof allTopics[number]) => !parentIds.has(t.id));

    // Get existing topic IDs in this path
    const existingTopicIds = new Set(path.nodes.map((n: any) => n.roadmapTopicId));

    // Filter: next level topics not already in the path
    const profile = await prisma.profile.findUnique({ where: { userId } });
    const knownTechs = new Set<string>((profile?.knownTechnologies || []).map((t: string) => t.toLowerCase()));

    const newTopics = leafTopics.filter((topic: typeof allTopics[number]) => {
      if (existingTopicIds.has(topic.id)) return false;
      if (topic.difficulty !== nextLevel) return false;
      const topicTags = topic.tags || [];
      const allTagsKnown = topicTags.length > 0 && topicTags.every((tag: string) => knownTechs.has(tag.toLowerCase()));
      if (allTagsKnown) return false;
      return true;
    });

    if (newTopics.length === 0) {
      throw Object.assign(new Error(`No new ${nextLevel} topics available`), { statusCode: 400 });
    }

    // Add new nodes
    const maxSort = Math.max(...path.nodes.map((n: any) => n.sortOrder), 0);
    await prisma.pathNode.createMany({
      data: newTopics.map((topic: typeof allTopics[number], i: number) => ({
        learningPathId: pathId,
        roadmapTopicId: topic.id,
        sortOrder: maxSort + i + 1,
        status: "NOT_STARTED" as const,
      })),
    });

    // Update path level & recalculate progress
    const totalNodes = path.nodes.length + newTopics.length;
    const completed = path.nodes.filter((n: any) => n.status === "COMPLETED" || n.status === "SKIPPED").length;
    const progressPercent = Math.round((completed / totalNodes) * 100);

    // Recalculate estimated weeks
    const newMinutes = newTopics.reduce((s: number, t: typeof allTopics[number]) => s + t.estimatedMinutes, 0);
    const weeklyMinutes = (profile?.weeklyHoursAvailable || 10) * 60;
    const additionalWeeks = Math.ceil(newMinutes / weeklyMinutes);

    const updated = await prisma.learningPath.update({
      where: { id: pathId },
      data: {
        currentLevel: nextLevel as any,
        progressPercent,
        estimatedWeeks: path.estimatedWeeks + additionalWeeks,
      },
      include: {
        roadmap: true,
        nodes: { include: { roadmapTopic: true }, orderBy: { sortOrder: "asc" } },
      },
    });

    return updated;
  }

  async regeneratePath(pathId: string, userId: string) {
    const path = await prisma.learningPath.findFirst({
      where: { id: pathId, userId },
      include: { nodes: { include: { roadmapTopic: true } }, roadmap: true },
    });
    if (!path) throw Object.assign(new Error("Path not found"), { statusCode: 404 });

    const profile = await prisma.profile.findUnique({ where: { userId } });
    if (!profile) throw Object.assign(new Error("Profile not found"), { statusCode: 400 });

    // Preserve nodes that user has started or completed
    const preservedNodes = path.nodes.filter(
      (n: any) => n.status === "COMPLETED" || n.status === "IN_PROGRESS"
    );
    const preservedTopicIds = new Set(preservedNodes.map((n: any) => n.roadmapTopicId));

    // Delete only NOT_STARTED / SKIPPED nodes
    const nodesToRemove = path.nodes.filter(
      (n: any) => n.status === "NOT_STARTED" || n.status === "SKIPPED"
    );
    if (nodesToRemove.length > 0) {
      await prisma.pathNode.deleteMany({
        where: { id: { in: nodesToRemove.map((n: any) => n.id) } },
      });
    }

    // Re-query leaf topics for this roadmap
    const allTopics = await prisma.roadmapTopic.findMany({
      where: { roadmapId: path.roadmapId },
      orderBy: { sortOrder: "asc" },
    });
    const parentIds = new Set<string>(
      allTopics.filter((t: typeof allTopics[number]) => t.parentId).map((t: typeof allTopics[number]) => t.parentId as string)
    );
    const leafTopics = allTopics.filter((t: typeof allTopics[number]) => !parentIds.has(t.id));

    // Build new filter using updated profile
    const knownTechs = new Set<string>(profile.knownTechnologies.map((t: string) => t.toLowerCase()));
    const difficultyMap: Record<string, string[]> = {
      BEGINNER: ["BEGINNER"],
      INTERMEDIATE: ["BEGINNER", "INTERMEDIATE"],
      ADVANCED: ["BEGINNER", "INTERMEDIATE", "ADVANCED"],
    };
    const allowedDifficulties = difficultyMap[profile.experienceLevel] || ["BEGINNER", "INTERMEDIATE", "ADVANCED"];

    const newTopics = leafTopics.filter((topic: typeof allTopics[number]) => {
      if (preservedTopicIds.has(topic.id)) return false; // already kept
      if (!allowedDifficulties.includes(topic.difficulty)) return false;
      const topicTags = (topic.tags as string[]) || [];
      const allTagsKnown = topicTags.length > 0 && topicTags.every((tag) => knownTechs.has(tag.toLowerCase()));
      if (allTagsKnown) return false;
      return true;
    });

    // Create new nodes after preserved ones
    const maxSort = preservedNodes.length > 0
      ? Math.max(...preservedNodes.map((n: any) => n.sortOrder))
      : -1;

    if (newTopics.length > 0) {
      await prisma.pathNode.createMany({
        data: newTopics.map((topic: typeof allTopics[number], i: number) => ({
          learningPathId: pathId,
          roadmapTopicId: topic.id,
          sortOrder: maxSort + i + 1,
          status: "NOT_STARTED" as const,
        })),
      });
    }

    // Recalculate stats
    const totalNodes = preservedNodes.length + newTopics.length;
    const completed = preservedNodes.filter((n: any) => n.status === "COMPLETED").length;
    const progressPercent = totalNodes > 0 ? Math.round((completed / totalNodes) * 100) : 0;

    const totalMinutes = newTopics.reduce((s: number, t: typeof allTopics[number]) => s + t.estimatedMinutes, 0)
      + preservedNodes.reduce((s: number, n: any) => s + (n.roadmapTopic?.estimatedMinutes || 0), 0);
    const weeklyMinutes = profile.weeklyHoursAvailable * 60;
    const estimatedWeeks = Math.ceil(totalMinutes / weeklyMinutes);

    const updated = await prisma.learningPath.update({
      where: { id: pathId },
      data: {
        currentLevel: profile.experienceLevel as any,
        description: `Tailored for ${profile.experienceLevel.toLowerCase()} level, targeting ${profile.targetRole}`,
        progressPercent,
        estimatedWeeks,
        status: progressPercent === 100 ? "COMPLETED" : "IN_PROGRESS",
      },
      include: {
        roadmap: true,
        nodes: { include: { roadmapTopic: true }, orderBy: { sortOrder: "asc" } },
      },
    });

    return updated;
  }

  async deletePath(pathId: string, userId: string) {
    const path = await prisma.learningPath.findFirst({ where: { id: pathId, userId } });
    if (!path) throw Object.assign(new Error("Path not found"), { statusCode: 404 });
    await prisma.pathNode.deleteMany({ where: { learningPathId: pathId } });
    await prisma.learningPath.delete({ where: { id: pathId } });
    return { deleted: true };
  }

  private flattenTopics(topics: any[]): any[] {
    const result: any[] = [];
    for (const topic of topics) {
      result.push(topic);
      if (topic.children?.length) {
        result.push(...this.flattenTopics(topic.children));
      }
    }
    return result;
  }
}

export const learningPathService = new LearningPathService();
