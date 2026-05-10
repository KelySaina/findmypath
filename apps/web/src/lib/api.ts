const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

type FetchOptions = {
  method?: string;
  body?: unknown;
  token?: string;
  cache?: RequestCache;
  tags?: string[];
};

async function apiFetch<T = unknown>(path: string, opts: FetchOptions = {}): Promise<T> {
  const { method = "GET", body, token, cache, tags } = opts;

  const headers: Record<string, string> = {};
  if (body) headers["Content-Type"] = "application/json";
  if (token) headers["Authorization"] = `Bearer ${token}`;

  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
    cache,
    next: tags ? { tags } : undefined,
  } as any);

  const json = await res.json();
  if (!res.ok) throw new Error(json.error || "API error");
  return json;
}

export const api = {
  // Auth
  register: (data: { email: string; password: string; firstName: string; lastName: string }) =>
    apiFetch("/api/v1/auth/register", { method: "POST", body: data }),

  login: (data: { email: string; password: string }) =>
    apiFetch("/api/v1/auth/login", { method: "POST", body: data }),

  refresh: (refreshToken: string) =>
    apiFetch("/api/v1/auth/refresh", { method: "POST", body: { refreshToken } }),

  // User
  getMe: (token: string) =>
    apiFetch("/api/v1/users/me", { token }),

  updateMe: (token: string, data: any) =>
    apiFetch("/api/v1/users/me", { method: "PUT", body: data, token }),

  submitOnboarding: (token: string, data: any) =>
    apiFetch("/api/v1/users/me/onboarding", { method: "POST", body: data, token }),

  getSkills: (token: string) =>
    apiFetch("/api/v1/users/me/skills", { token }),

  // Roadmaps
  getRoadmaps: (params?: Record<string, string>) => {
    const query = params ? "?" + new URLSearchParams(params).toString() : "";
    return apiFetch(`/api/v1/roadmaps${query}`, { cache: "force-cache", tags: ["roadmaps"] });
  },

  getRoadmap: (slug: string) =>
    apiFetch(`/api/v1/roadmaps/${slug}`, { cache: "force-cache", tags: [`roadmap-${slug}`] }),

  // Learning Paths
  generatePath: (token: string, roadmapSlug: string) =>
    apiFetch("/api/v1/paths", { method: "POST", body: { roadmapSlug }, token }),

  getMyPaths: (token: string, status?: string) => {
    const query = status ? `?status=${status}` : "";
    return apiFetch(`/api/v1/paths${query}`, { token });
  },

  getPath: (token: string, id: string) =>
    apiFetch(`/api/v1/paths/${id}`, { token }),

  updateNodeStatus: (token: string, pathId: string, nodeId: string, status: string, notes?: string) =>
    apiFetch(`/api/v1/paths/${pathId}/nodes/${nodeId}`, {
      method: "PATCH", body: { status, notes }, token,
    }),

  updatePathStatus: (token: string, pathId: string, status: string) =>
    apiFetch(`/api/v1/paths/${pathId}`, { method: "PATCH", body: { status }, token }),

  advanceLevel: (token: string, pathId: string) =>
    apiFetch(`/api/v1/paths/${pathId}/advance`, { method: "POST", token }),

  regeneratePath: (token: string, pathId: string) =>
    apiFetch(`/api/v1/paths/${pathId}/regenerate`, { method: "POST", token }),

  deletePath: (token: string, pathId: string) =>
    apiFetch(`/api/v1/paths/${pathId}`, { method: "DELETE", token }),
};
