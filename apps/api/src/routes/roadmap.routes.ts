import type { FastifyInstance } from "fastify";
import { roadmapService } from "../services/roadmap.service.js";

export async function roadmapRoutes(app: FastifyInstance) {
  // GET / — list all roadmaps (public)
  app.get("/", async (request: any) => {
    const { category, targetProfile, difficulty } = request.query as any;
    const roadmaps = await roadmapService.getAll({ category, targetProfile, difficulty });
    return { success: true, data: roadmaps };
  });

  // GET /:slug — get roadmap with full topic tree (public)
  app.get("/:slug", async (request: any) => {
    const { slug } = request.params as any;
    const roadmap = await roadmapService.getBySlug(slug);
    return { success: true, data: roadmap };
  });

  // GET /profile/:profile — get roadmaps for an IT profile (public)
  app.get("/profile/:profile", async (request: any) => {
    const { profile } = request.params as any;
    const { level } = request.query as any;
    const roadmaps = await roadmapService.getTopicsByProfile(profile, level || "BEGINNER");
    return { success: true, data: roadmaps };
  });
}
