import type { FastifyInstance } from "fastify";
import { learningPathService } from "../services/learning-path.service.js";

export async function learningPathRoutes(app: FastifyInstance) {
  // All routes require auth
  app.addHook("preHandler", app.authenticate);

  // POST / — generate a new learning path from a roadmap
  app.post("/", async (request: any, reply: any) => {
    const { roadmapSlug } = request.body as any;
    if (!roadmapSlug) return reply.code(400).send({ success: false, error: "roadmapSlug required" });

    const path = await learningPathService.generatePath(request.user.sub, roadmapSlug);
    reply.code(201).send({ success: true, data: path });
  });

  // GET / — list user's learning paths
  app.get("/", async (request: any) => {
    const { status } = request.query as any;
    const paths = await learningPathService.getUserPaths(request.user.sub, status);

    const result = paths.map((p: any) => ({
      ...p,
      totalNodes: p._count.nodes,
      completedNodes: p.nodes.filter((n: any) => n.status === "COMPLETED").length,
      _count: undefined,
    }));

    return { success: true, data: result };
  });

  // GET /:id — get path detail
  app.get("/:id", async (request: any) => {
    const { id } = request.params as any;
    const path = await learningPathService.getPathDetail(id, request.user.sub);
    return { success: true, data: path };
  });

  // PATCH /:id/nodes/:nodeId — update node status
  app.patch("/:id/nodes/:nodeId", async (request: any) => {
    const { id, nodeId } = request.params as any;
    const { status, notes } = request.body as any;

    if (!["NOT_STARTED", "IN_PROGRESS", "COMPLETED", "SKIPPED"].includes(status)) {
      throw Object.assign(new Error("Invalid status"), { statusCode: 400 });
    }

    const node = await learningPathService.updateNodeStatus(id, nodeId, request.user.sub, status, notes);
    return { success: true, data: node };
  });

  // PATCH /:id — update path status (pause/resume/abandon)
  app.patch("/:id", async (request: any) => {
    const { id } = request.params as any;
    const { status } = request.body as any;
    // Delegated inline for simplicity
    const { prisma } = await import("@findmypath/db");
    const path = await prisma.learningPath.findFirst({ where: { id, userId: request.user.sub } });
    if (!path) throw Object.assign(new Error("Path not found"), { statusCode: 404 });

    const updated = await prisma.learningPath.update({
      where: { id },
      data: { status },
    });
    return { success: true, data: updated };
  });

  // POST /:id/advance — unlock next difficulty level
  app.post("/:id/advance", async (request: any) => {
    const { id } = request.params as any;
    const path = await learningPathService.advanceLevel(id, request.user.sub);
    return { success: true, data: path };
  });

  // POST /:id/regenerate — regenerate path based on updated profile (preserves progress)
  app.post("/:id/regenerate", async (request: any) => {
    const { id } = request.params as any;
    const path = await learningPathService.regeneratePath(id, request.user.sub);
    return { success: true, data: path };
  });

  // DELETE /:id — delete a learning path
  app.delete("/:id", async (request: any) => {
    const { id } = request.params as any;
    const result = await learningPathService.deletePath(id, request.user.sub);
    return { success: true, data: result };
  });
}
