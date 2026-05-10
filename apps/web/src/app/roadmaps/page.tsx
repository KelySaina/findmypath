"use client";
import { useAuth } from "@/lib/auth";
import { api } from "@/lib/api";
import { useEffect, useState } from "react";
import {
  User, Puzzle, Code2, Wrench, Lightbulb, Target,
  Palette, Server, RefreshCw, Zap, Smartphone, BarChart3, Brain,
  ShieldCheck, Cloud, Database, FlaskConical, Gamepad2, Building2, Package,
  Clock, BookOpen, ArrowRight, Loader2, X, ChevronDown, ChevronRight,
  Sparkles, Trophy, ArrowUpCircle, Search, CheckCircle2,
} from "lucide-react";
import { type LucideIcon } from "lucide-react";
import { useToast } from "@/components/Toast";

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  ROLE: User, FRAMEWORK: Puzzle, LANGUAGE: Code2, TOOL: Wrench, CONCEPT: Lightbulb, SPECIALIZATION: Target,
};

const PROFILE_ICONS: Record<string, LucideIcon> = {
  FRONTEND: Palette, BACKEND: Server, FULLSTACK: RefreshCw, DEVOPS: Zap, MOBILE: Smartphone,
  DATA_SCIENCE: BarChart3, AI_ML: Brain, CYBER_SECURITY: ShieldCheck, CLOUD: Cloud, DATABASE: Database,
  QA: FlaskConical, GAME_DEV: Gamepad2, SYSTEM_DESIGN: Building2, OTHER: Package,
};

type Roadmap = {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  targetProfile: string;
  estimatedHours: number;
  _count?: { topics: number };
  topicCount?: number;
};

type TopicChild = {
  id: string;
  slug: string;
  title: string;
  difficulty: string;
  estimatedMinutes: number;
  description?: string;
  children?: TopicChild[];
};

type RoadmapDetail = Roadmap & {
  topics: TopicChild[];
};

const DIFFICULTY_COLORS: Record<string, string> = {
  BEGINNER: "text-green-400", INTERMEDIATE: "text-yellow-400", ADVANCED: "text-red-400",
};
const DIFFICULTY_BG: Record<string, string> = {
  BEGINNER: "bg-green-500/10 border-green-500/30 text-green-400",
  INTERMEDIATE: "bg-yellow-500/10 border-yellow-500/30 text-yellow-400",
  ADVANCED: "bg-red-500/10 border-red-500/30 text-red-400",
};
const DIFFICULTY_ICONS: Record<string, LucideIcon> = {
  BEGINNER: Sparkles, INTERMEDIATE: Trophy, ADVANCED: ArrowUpCircle,
};

export default function RoadmapsPage() {
  const { user, token } = useAuth();
  const [roadmaps, setRoadmaps] = useState<Roadmap[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");
  const [generating, setGenerating] = useState<string | null>(null);
  const [preview, setPreview] = useState<RoadmapDetail | null>(null);
  const [previewLoading, setPreviewLoading] = useState(false);
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set());
  const [search, setSearch] = useState("");
  const [userPathSlugs, setUserPathSlugs] = useState<Record<string, string>>({});
  const [profileFilter, setProfileFilter] = useState<string>("All");
  const { toast } = useToast();

  useEffect(() => {
    (async () => {
      try {
        const res: any = await api.getRoadmaps();
        setRoadmaps(res.data || []);
      } catch {}
      setLoading(false);
    })();
  }, []);

  // Set default profile filter to user's target role
  useEffect(() => {
    if (user?.profile?.targetRole) {
      setProfileFilter(user.profile.targetRole);
    }
  }, [user]);

  // Fetch user's existing paths to mark roadmaps already started
  useEffect(() => {
    if (!token) return;
    (async () => {
      try {
        const res: any = await api.getMyPaths(token);
        const paths = res.data || [];
        const slugMap: Record<string, string> = {};
        for (const p of paths) {
          if (p.roadmap?.slug) slugMap[p.roadmap.slug] = p.id;
        }
        setUserPathSlugs(slugMap);
      } catch {}
    })();
  }, [token]);

  const handleGenerate = async (slug: string) => {
    if (!token) {
      window.location.href = "/login";
      return;
    }
    if (!user?.profile?.onboardingCompleted) {
      window.location.href = "/onboarding";
      return;
    }
    setGenerating(slug);
    try {
      toast("Generating your personalized path...", "info");
      const res: any = await api.generatePath(token, slug);
      const pathId = res.data?.id || res.id;
      toast("Path created!", "success");
      window.location.href = `/paths/${pathId}`;
    } catch (err: any) {
      toast(err.message || "Failed to generate path", "error");
    }
    setGenerating(null);
  };

  const openPreview = async (slug: string) => {
    setPreviewLoading(true);
    setPreview(null);
    try {
      const res: any = await api.getRoadmap(slug);
      setPreview(res.data || res);
      setExpandedSections(new Set());
    } catch (err: any) {
      toast(err.message || "Failed to load roadmap", "error");
    }
    setPreviewLoading(false);
  };

  const toggleSection = (id: string) => {
    setExpandedSections((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const categories = ["All", ...new Set(roadmaps.map((r) => r.category))];
  const profiles = ["All", ...new Set(roadmaps.map((r) => r.targetProfile))];
  const filtered = roadmaps
    .filter((r) => profileFilter === "All" || r.targetProfile === profileFilter)
    .filter((r) => filter === "All" || r.category === filter)
    .filter((r) => !search || r.title.toLowerCase().includes(search.toLowerCase()) || r.description.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="text-3xl font-bold">Explore Roadmaps</h1>
      <p className="mt-2 text-surface-400">
        Browse curated learning paths for every IT career profile
      </p>

      {/* Search */}
      <div className="relative mt-6">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-surface-500" />
        <input
          type="text"
          placeholder="Search roadmaps..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-xl border border-surface-700 bg-surface-800 py-2.5 pl-10 pr-4 text-sm placeholder:text-surface-600 focus:border-brand-500 focus:outline-none transition-colors"
        />
      </div>

      {/* Profile filter */}
      <div className="mt-6">
        <label className="text-xs text-surface-500 uppercase tracking-wide">Target Role</label>
        <div className="mt-2 flex flex-wrap gap-2">
          {profiles.map((profile) => {
            const PIcon = PROFILE_ICONS[profile];
            return (
              <button
                key={profile}
                onClick={() => setProfileFilter(profile)}
                className={`btn-secondary text-xs gap-1.5 ${profileFilter === profile ? "border-brand-500 bg-brand-500/10 text-brand-300" : ""}`}
              >
                {PIcon && <PIcon className="h-3.5 w-3.5" />}
                {profile === "All" ? "All Roles" : profile.replace(/_/g, " ")}
              </button>
            );
          })}
        </div>
      </div>

      {/* Category filter */}
      <div className="mt-8 flex flex-wrap gap-2">
        {categories.map((cat) => {
          const CatIcon = CATEGORY_ICONS[cat];
          return (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`btn-secondary text-xs gap-1.5 ${filter === cat ? "border-brand-500 bg-brand-500/10 text-brand-300" : ""}`}
            >
              {CatIcon && <CatIcon className="h-3.5 w-3.5" />}
              {cat === "All" ? "All" : cat}
            </button>
          );
        })}
      </div>

      {/* Roadmap grid */}
      {loading ? (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="card animate-pulse">
              <div className="h-8 w-8 rounded bg-surface-700" />
              <div className="mt-4 h-5 w-40 rounded bg-surface-700" />
              <div className="mt-2 h-3 w-full rounded bg-surface-700" />
              <div className="mt-1 h-3 w-3/4 rounded bg-surface-700" />
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((roadmap) => {
            const ProfileIcon = PROFILE_ICONS[roadmap.targetProfile] || Package;
            return (
            <div key={roadmap.slug} className="card group hover:border-brand-500/40 transition-all flex flex-col">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-500/10 border border-brand-500/20 text-brand-400 group-hover:bg-brand-500/20 transition-colors">
                  <ProfileIcon className="h-5 w-5" />
                </div>
                <span className="rounded-full border border-surface-600 bg-surface-800 px-2 py-0.5 text-[10px] text-surface-400 uppercase">
                  {roadmap.category}
                </span>
              </div>
              <h3 className="mt-3 text-lg font-semibold group-hover:text-brand-300 transition-colors">
                {roadmap.title}
              </h3>
              <p className="mt-2 text-sm text-surface-400 flex-1">{roadmap.description}</p>
              <div className="mt-4 flex items-center justify-between">
                <div className="flex gap-4 text-xs text-surface-500">
                  <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" /> ~{roadmap.estimatedHours}h</span>
                  {(roadmap._count?.topics || roadmap.topicCount) ? <span className="inline-flex items-center gap-1"><BookOpen className="h-3 w-3" /> {roadmap._count?.topics || roadmap.topicCount} topics</span> : null}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => openPreview(roadmap.slug)}
                    className="btn-secondary text-xs py-1.5 px-3 gap-1"
                  >
                    <BookOpen className="h-3 w-3" /> Preview
                  </button>
                  {user && (
                    userPathSlugs[roadmap.slug] ? (
                      <a
                        href={`/paths/${userPathSlugs[roadmap.slug]}`}
                        className="btn-secondary text-xs py-1.5 px-3 gap-1 border-green-500/30 bg-green-500/10 text-green-400 hover:bg-green-500/20"
                      >
                        <CheckCircle2 className="h-3 w-3" /> Continue
                      </a>
                    ) : (
                    <button
                      onClick={() => handleGenerate(roadmap.slug)}
                      disabled={generating === roadmap.slug}
                      className="btn-primary text-xs py-1.5 px-3 gap-1"
                    >
                      {generating === roadmap.slug ? (
                        <Loader2 className="h-3 w-3 animate-spin" />
                      ) : (
                        <>Start <ArrowRight className="h-3 w-3" /></>
                      )}
                    </button>
                    )
                  )}
                </div>
              </div>
            </div>
            );
          })}
        </div>
      )}

      {!loading && filtered.length === 0 && (
        <div className="mt-10 text-center text-surface-500">
          No roadmaps found for this category.
        </div>
      )}

      {/* Preview Modal */}
      {(preview || previewLoading) && (
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto py-10">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => { setPreview(null); setPreviewLoading(false); }} />
          <div className="relative w-full max-w-2xl rounded-2xl border border-surface-700 bg-surface-900 shadow-2xl mx-4">
            {previewLoading ? (
              <div className="flex items-center justify-center py-20">
                <Loader2 className="h-8 w-8 text-brand-400 animate-spin" />
              </div>
            ) : preview && (
              <>
                {/* Header */}
                <div className="flex items-start justify-between gap-4 border-b border-surface-700 p-6">
                  <div>
                    <h2 className="text-xl font-bold">{preview.title}</h2>
                    <p className="mt-1 text-sm text-surface-400">{preview.description}</p>
                    <div className="mt-3 flex gap-4 text-xs text-surface-500">
                      <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" /> ~{preview.estimatedHours}h</span>
                      <span className="inline-flex items-center gap-1"><BookOpen className="h-3 w-3" /> {preview.topics?.reduce((s: number, t: TopicChild) => s + 1 + (t.children?.length || 0), 0)} topics</span>
                    </div>
                  </div>
                  <button
                    onClick={() => setPreview(null)}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-surface-700 text-surface-500 hover:text-white transition-colors shrink-0"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Topic Tree */}
                <div className="max-h-[60vh] overflow-y-auto p-6 space-y-2">
                  {preview.topics?.map((section, sIdx) => {
                    const isOpen = expandedSections.has(section.id);
                    const DiffIcon = DIFFICULTY_ICONS[section.difficulty] || Sparkles;
                    const childCount = section.children?.length || 0;

                    return (
                      <div key={section.id} className="rounded-xl border border-surface-700 bg-surface-800/50 overflow-hidden">
                        <button
                          onClick={() => toggleSection(section.id)}
                          className="flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-surface-800 transition-colors"
                        >
                          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-surface-700 text-xs font-bold text-surface-400 shrink-0">
                            {sIdx + 1}
                          </span>
                          <div className="flex-1 min-w-0">
                            <h4 className="text-sm font-semibold truncate">{section.title}</h4>
                            <div className="flex gap-3 mt-0.5">
                              <span className={`text-[11px] inline-flex items-center gap-1 ${DIFFICULTY_COLORS[section.difficulty] || ""}`}>
                                <DiffIcon className="h-3 w-3" /> {section.difficulty}
                              </span>
                              {childCount > 0 && (
                                <span className="text-[11px] text-surface-500">{childCount} subtopics</span>
                              )}
                              <span className="text-[11px] text-surface-500">~{section.estimatedMinutes}min</span>
                            </div>
                          </div>
                          {childCount > 0 && (
                            <ChevronDown className={`h-4 w-4 text-surface-500 transition-transform duration-200 shrink-0 ${isOpen ? "rotate-180" : ""}`} />
                          )}
                        </button>

                        {isOpen && section.children && section.children.length > 0 && (
                          <div className="border-t border-surface-700 bg-surface-900/50 px-4 py-2 space-y-1">
                            {section.children.map((child, cIdx) => {
                              const CDiffIcon = DIFFICULTY_ICONS[child.difficulty] || Sparkles;
                              return (
                                <div key={child.id} className="flex items-center gap-3 py-2 px-2 rounded-lg hover:bg-surface-800/50">
                                  <span className="text-[11px] text-surface-600 font-mono w-5 shrink-0">
                                    {sIdx + 1}.{cIdx + 1}
                                  </span>
                                  <div className="flex-1 min-w-0">
                                    <p className="text-sm text-surface-300 truncate">{child.title}</p>
                                  </div>
                                  <span className={`text-[10px] inline-flex items-center gap-0.5 shrink-0 ${DIFFICULTY_COLORS[child.difficulty] || ""}`}>
                                    <CDiffIcon className="h-2.5 w-2.5" /> {child.difficulty}
                                  </span>
                                  <span className="text-[10px] text-surface-500 shrink-0">~{child.estimatedMinutes}min</span>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Footer */}
                <div className="border-t border-surface-700 p-6 flex items-center justify-between">
                  <button
                    onClick={() => setPreview(null)}
                    className="btn-secondary text-sm"
                  >
                    Close
                  </button>
                  {user && (
                    <button
                      onClick={() => { setPreview(null); handleGenerate(preview.slug); }}
                      disabled={generating === preview.slug}
                      className="btn-primary text-sm gap-2"
                    >
                      {generating === preview.slug ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <>Generate My Path <ArrowRight className="h-4 w-4" /></>
                      )}
                    </button>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
