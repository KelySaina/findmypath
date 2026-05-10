import type { FastifyInstance } from "fastify";
import type { WebSocket } from "@fastify/websocket";

// ── Connected clients registry: userId -> Set<WebSocket> ──
const clients = new Map<string, Set<WebSocket>>();

export function getConnectedCount(): number {
  let count = 0;
  for (const sockets of clients.values()) count += sockets.size;
  return count;
}

/**
 * Broadcast a message to all WebSocket connections for a given user.
 */
export function broadcast(userId: string, message: { type: string; payload: any }): void {
  const sockets = clients.get(userId);
  if (!sockets) return;

  const data = JSON.stringify(message);
  for (const ws of sockets) {
    if (ws.readyState === 1) { // OPEN
      ws.send(data);
    }
  }
}

/**
 * Broadcast to ALL connected users (e.g., system announcements).
 */
export function broadcastAll(message: { type: string; payload: any }): void {
  const data = JSON.stringify(message);
  for (const sockets of clients.values()) {
    for (const ws of sockets) {
      if (ws.readyState === 1) ws.send(data);
    }
  }
}

/**
 * Register WebSocket routes on the Fastify app.
 * Client connects to: ws://localhost:4000/ws?token=<JWT>
 */
export async function registerWebSocket(app: FastifyInstance) {
  app.get("/ws", { websocket: true }, async (socket, request) => {
    // ── Authenticate via query param token ──
    const url = new URL(request.url, `http://${request.headers.host}`);
    const token = url.searchParams.get("token");

    if (!token) {
      socket.send(JSON.stringify({ type: "ERROR", payload: "Missing token" }));
      socket.close(4001, "Unauthorized");
      return;
    }

    let userId: string;
    try {
      const decoded: any = app.jwt.verify(token);
      userId = decoded.sub;
    } catch {
      socket.send(JSON.stringify({ type: "ERROR", payload: "Invalid token" }));
      socket.close(4001, "Unauthorized");
      return;
    }

    // ── Register connection ──
    if (!clients.has(userId)) clients.set(userId, new Set());
    clients.get(userId)!.add(socket);

    app.log.info(`WS connected: user=${userId} (total=${getConnectedCount()})`);

    // Send welcome
    socket.send(JSON.stringify({
      type: "CONNECTED",
      payload: { userId, timestamp: new Date().toISOString() },
    }));

    // ── Handle incoming messages (ping/pong, commands) ──
    socket.on("message", (raw: Buffer) => {
      try {
        const msg = JSON.parse(raw.toString());

        if (msg.type === "PING") {
          socket.send(JSON.stringify({ type: "PONG", payload: { timestamp: new Date().toISOString() } }));
        }
      } catch {
        // Ignore malformed messages
      }
    });

    // ── Cleanup on disconnect ──
    socket.on("close", () => {
      const userSockets = clients.get(userId);
      if (userSockets) {
        userSockets.delete(socket);
        if (userSockets.size === 0) clients.delete(userId);
      }
      app.log.info(`WS disconnected: user=${userId} (total=${getConnectedCount()})`);
    });

    socket.on("error", (err) => {
      app.log.error(`WS error: user=${userId}`, err);
    });
  });
}
