"use client";
import { useAuth } from "@/lib/auth";
import { api } from "@/lib/api";
import { useEffect, useState } from "react";
import { Lock, MapPinned, Plus, ArrowRight, Search } from "lucide-react";

type LearningPath = {
  id: string;
  title: string;
  status: string;
  progressPercent: number;
  estimatedWeeks: number;
  startedAt: string;
  roadmap: { title: string; slug: string };
  nodes?: { status: string }[];
};

export default function PathsPage() {
  const { user, token, loading: authLoading } = useAuth();
  const [paths, setPaths] = useState<LearningPath[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("ALL");
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (!token) return;
    (async () => {
      try {
        const res: any = await api.getMyPaths(token);
        setPaths(res.data || []);
      } catch {}
      setLoading(false);
    })();
  }, [token]);

  if (authLoading) return null;
  if (!user) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-6">
        <div className="card max-w-md text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-surface-700/50">
            <Lock className="h-7 w-7 text-surface-400" />
          </div>
          <h1 className="text-2xl font-bold">Sign in to see your paths</h1>
          <div className="mt-6 flex gap-3 justify-center">
            <a href="/login" className="btn-primary">Log in</a>
            <a href="/register" className="btn-secondary">Create account</a>
          </div>
        </div>
      </div>
    );
  }

  const filtered = (filter === "ALL" ? paths : paths.filter((p) => p.status === filter))
    .filter((p) => !search || p.title.toLowerCase().includes(search.toLowerCase()) || p.roadmap.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">My Learning Paths</h1>
          <p className="mt-1 text-surface-400">{paths.length} paths total</p>
        </div>
        <a href="/roadmaps" className="btn-primary text-sm gap-1.5">
          <Plus className="h-4 w-4" /> New Path
        </a>
      </div>

      {/* Search */}
      <div className="relative mt-6">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-surface-500" />
        <input
          type="text"
          placeholder="Search paths..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-xl border border-surface-700 bg-surface-800 py-2.5 pl-10 pr-4 text-sm placeholder:text-surface-600 focus:border-brand-500 focus:outline-none transition-colors"
        />
      </div>

      <div className="mt-4 flex gap-2">
        {["ALL", "ACTIVE", "COMPLETED", "PAUSED"].map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`btn-secondary text-xs ${filter === s ? "border-brand-500 bg-brand-500/10 text-brand-300" : ""}`}
          >
            {s}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="mt-6 space-y-4">
          {[1, 2, 3].map((i) => <div key={i} className="card animate-pulse h-24" />)}
        </div>
      ) : filtered.length === 0 ? (
        <div className="mt-10 card text-center py-12 border-dashed border-surface-600">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-surface-700/50">
            <MapPinned className="h-7 w-7 text-surface-400" />
          </div>
          <p className="text-surface-400">No paths found.</p>
          <a href="/roadmaps" className="btn-primary mt-4 inline-flex gap-1.5">
            Browse Roadmaps <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {filtered.map((path) => {
            const done = path.nodes?.filter((n) => n.status === "COMPLETED").length || 0;
            const total = path.nodes?.length || 0;
            const pct = total > 0 ? Math.round((done / total) * 100) : 0;
            return (
              <a key={path.id} href={`/paths/${path.id}`} className="card block hover:border-brand-500/40 transition-all">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold">{path.title}</h3>
                    <p className="text-sm text-surface-400">{done}/{total} topics • ~{path.estimatedWeeks}w • Started {new Date(path.startedAt).toLocaleDateString()}</p>
                  </div>
                  <span className={`rounded-full px-3 py-1 text-xs font-medium ${
                    path.status === "ACTIVE" ? "bg-green-500/10 text-green-400 border border-green-500/30" :
                    path.status === "COMPLETED" ? "bg-brand-500/10 text-brand-400 border border-brand-500/30" :
                    "bg-surface-700 text-surface-400"
                  }`}>{path.status}</span>
                </div>
                <div className="mt-3 h-2 rounded-full bg-surface-700">
                  <div className="h-full rounded-full bg-brand-500 transition-all" style={{ width: `${pct}%` }} />
                </div>
                <div className="mt-1 text-right text-xs text-surface-400">{pct}%</div>
              </a>
            );
          })}
        </div>
      )}
    </div>
  );
}
