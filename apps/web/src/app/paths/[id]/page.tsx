"use client";
import { useAuth } from "@/lib/auth";
import { api } from "@/lib/api";
import { useEffect, useState, useMemo } from "react";
import { useParams } from "next/navigation";
import {
  Square, CircleDot, CheckCircle2, SkipForward,
  FileText, Video, GraduationCap, BookOpen, Wrench, Hammer, Github, Gamepad2, Link2,
  Paperclip, ChevronDown, ChevronLeft, ChevronRight, Play, Check, RotateCcw,
  ArrowLeft, Search, Loader2, Trash2, ArrowUpCircle, X, ExternalLink,
  Trophy, Lock, Sparkles,
} from "lucide-react";
import { type LucideIcon } from "lucide-react";
import { ConfirmModal } from "@/components/Modal";
import { useToast } from "@/components/Toast";

import { useGameMode } from "@/lib/game-mode";

type PathNode = {
  id: string;
  sortOrder: number;
  status: string;
  personalNotes: string | null;
  startedAt: string | null;
  completedAt: string | null;
  timeSpentMinutes: number;
  roadmapTopic: {
    id: string;
    title: string;
    slug: string;
    description: string | null;
    content: string | null;
    difficulty: string;
    estimatedMinutes: number;
    resourceLinks: { title: string; url: string; type: string }[] | null;
    tags: string[];
    isOptional: boolean;
    parent?: { id: string; title: string; slug: string; description: string | null; sortOrder: number } | null;
  };
};

type PathDetail = {
  id: string;
  title: string;
  description: string | null;
  status: string;
  currentLevel: string;
  targetLevel: string;
  progressPercent: number;
  estimatedWeeks: number;
  startedAt: string;
  roadmap: { title: string; slug: string };
  nodes: PathNode[];
};

const STATUS_ICONS: Record<string, LucideIcon> = {
  NOT_STARTED: Square, IN_PROGRESS: CircleDot, COMPLETED: CheckCircle2, SKIPPED: SkipForward,
};
const STATUS_COLORS: Record<string, string> = {
  NOT_STARTED: "text-surface-500", IN_PROGRESS: "text-brand-400", COMPLETED: "text-green-400", SKIPPED: "text-surface-500",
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
const RESOURCE_TYPE_ICONS: Record<string, LucideIcon> = {
  article: FileText, video: Video, course: GraduationCap, docs: BookOpen,
  tutorial: Wrench, tool: Hammer, github: Github, interactive: Gamepad2,
};

const LEVELS = ["BEGINNER", "INTERMEDIATE", "ADVANCED"];
const ITEMS_PER_PAGE = 8;

export default function PathDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { token, loading: authLoading } = useAuth();
  const [path, setPath] = useState<PathDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [expandedNode, setExpandedNode] = useState<string | null>(null);
  const [updatingNode, setUpdatingNode] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [advancing, setAdvancing] = useState(false);
  const [regenerating, setRegenerating] = useState(false);
  const [activeLevel, setActiveLevel] = useState<string>("BEGINNER");
  const [page, setPage] = useState(1);
  const [viewerUrl, setViewerUrl] = useState<string | null>(null);
  const [viewerTitle, setViewerTitle] = useState("");
  const [topicSearch, setTopicSearch] = useState("");
  const { toast } = useToast();
  const { gameMode, addXp, triggerConfetti, level: gameLevel, rank, xp, xpProgress } = useGameMode();

  useEffect(() => {
    if (!token || !id) return;
    (async () => {
      try {
        const res: any = await api.getPath(token, id);
        const data = res.data || res;
        setPath(data);
        setActiveLevel(data.currentLevel || "BEGINNER");
      } catch {}
      setLoading(false);
    })();
  }, [token, id]);

  // Group nodes by difficulty
  const nodesByLevel = useMemo(() => {
    if (!path) return {};
    const groups: Record<string, PathNode[]> = {};
    for (const node of path.nodes) {
      const diff = node.roadmapTopic.difficulty;
      if (!groups[diff]) groups[diff] = [];
      groups[diff].push(node);
    }
    for (const key in groups) {
      groups[key].sort((a, b) => a.sortOrder - b.sortOrder);
    }
    return groups;
  }, [path]);

  // Level stats
  const levelStats = useMemo(() => {
    const stats: Record<string, { total: number; completed: number; allDone: boolean }> = {};
    for (const level of LEVELS) {
      const nodes = nodesByLevel[level] || [];
      const completed = nodes.filter((n) => n.status === "COMPLETED" || n.status === "SKIPPED").length;
      stats[level] = { total: nodes.length, completed, allDone: nodes.length > 0 && completed === nodes.length };
    }
    return stats;
  }, [nodesByLevel]);

  // Pagination
  const currentNodes = (nodesByLevel[activeLevel] || [])
    .filter((n) => !topicSearch || n.roadmapTopic.title.toLowerCase().includes(topicSearch.toLowerCase()));
  const totalPages = Math.max(1, Math.ceil(currentNodes.length / ITEMS_PER_PAGE));
  const pagedNodes = currentNodes.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  useEffect(() => { setPage(1); }, [activeLevel, topicSearch]);

  const currentLevelIdx = path ? LEVELS.indexOf(path.currentLevel) : 0;
  const canAdvance = path && currentLevelIdx < LEVELS.length - 1 && levelStats[path.currentLevel]?.allDone;

  const updateStatus = async (nodeId: string, status: string) => {
    if (!token || !path) return;
    setUpdatingNode(nodeId);
    try {
      await api.updateNodeStatus(token, path.id, nodeId, status);
      const res: any = await api.getPath(token, path.id);
      setPath(res.data || res);

      // Game mode XP rewards
      if (gameMode && (status === "COMPLETED" || status === "SKIPPED")) {
        const node = path.nodes.find((n) => n.id === nodeId);
        const difficulty = node?.roadmapTopic?.difficulty || "BEGINNER";
        if (status === "COMPLETED") {
          const xpReward = difficulty === "ADVANCED" ? 50 : difficulty === "INTERMEDIATE" ? 30 : 15;
          addXp(xpReward);
          triggerConfetti();
          toast(`+${xpReward} XP! Topic completed! 🎉`, "success");
        } else {
          addXp(5);
          toast(`+5 XP — Topic skipped`, "info");
        }
      }
    } catch (err: any) {
      toast(err.message || "Failed to update", "error");
    }
    setUpdatingNode(null);
  };

  const handleAdvance = async () => {
    if (!token || !path) return;
    setAdvancing(true);
    try {
      const res: any = await api.advanceLevel(token, path.id);
      const data = res.data || res;
      setPath(data);
      const nextLevel = LEVELS[currentLevelIdx + 1];
      if (nextLevel) setActiveLevel(nextLevel);
      toast(`Unlocked ${nextLevel} topics!`, "success");
    } catch (err: any) {
      toast(err.message || "Failed to advance", "error");
    }
    setAdvancing(false);
  };

  const handleDelete = async () => {
    if (!token || !path) return;
    setDeleting(true);
    try {
      await api.deletePath(token, path.id);
      toast("Path deleted", "success");
      window.location.href = "/dashboard";
    } catch (err: any) {
      toast(err.message || "Failed to delete", "error");
      setDeleting(false);
    }
  };

  const handleRegenerate = async () => {
    if (!token || !path) return;
    setRegenerating(true);
    try {
      const res: any = await api.regeneratePath(token, path.id);
      const data = res.data || res;
      setPath(data);
      setActiveLevel(data.currentLevel || "BEGINNER");
      setPage(1);
      setTopicSearch("");
      toast("Path regenerated! Your progress was preserved.", "success");
    } catch (err: any) {
      toast(err.message || "Failed to regenerate", "error");
    }
    setRegenerating(false);
  };

  const openResource = (url: string, title: string) => {
    setViewerUrl(url);
    setViewerTitle(title);
  };

  if (authLoading || loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 text-brand-400 animate-spin" />
      </div>
    );
  }

  if (!path) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="card text-center">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-surface-700/50">
            <Search className="h-7 w-7 text-surface-400" />
          </div>
          <p className="text-surface-400">Path not found</p>
          <a href="/dashboard" className="btn-primary mt-4 inline-flex gap-1.5">
            <ArrowLeft className="h-4 w-4" /> Back to Dashboard
          </a>
        </div>
      </div>
    );
  }

  const completedCount = path.nodes.filter((n) => n.status === "COMPLETED").length;
  const progress = path.nodes.length > 0 ? Math.round((completedCount / path.nodes.length) * 100) : 0;

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <a href="/dashboard" className="inline-flex items-center gap-1.5 text-sm text-surface-500 hover:text-brand-400 transition-colors">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Dashboard
          </a>
          <h1 className="mt-2 text-3xl font-bold">{path.title}</h1>
          <p className="mt-1 text-surface-400">{path.description}</p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className={`rounded-full px-3 py-1 text-xs font-medium ${
            path.status === "ACTIVE" ? "bg-green-500/10 text-green-400 border border-green-500/30" :
            path.status === "COMPLETED" ? "bg-brand-500/10 text-brand-400 border border-brand-500/30" :
            "bg-surface-700 text-surface-400"
          }`}>
            {path.status}
          </span>
          <button
            onClick={handleRegenerate}
            disabled={regenerating}
            className="flex h-8 items-center gap-1.5 rounded-lg border border-surface-700 px-3 text-xs text-surface-400 hover:text-brand-400 hover:border-brand-500/30 transition-colors"
            title="Regenerate path based on updated profile (keeps your progress)"
          >
            {regenerating ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <RotateCcw className="h-3.5 w-3.5" />}
            Regenerate
          </button>
          <button
            onClick={() => setShowDeleteModal(true)}
            disabled={deleting}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-surface-700 text-surface-500 hover:text-red-400 hover:border-red-500/30 transition-colors"
            title="Delete path"
          >
            {deleting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Progress bar */}
      <div className="mt-6 card">
        <div className="flex items-center justify-between text-sm">
          <span className="text-surface-400">{completedCount}/{path.nodes.length} topics completed</span>
          <span className="font-semibold text-brand-400">{progress}%</span>
        </div>
        <div className="mt-2 h-3 rounded-full bg-surface-700">
          <div className="h-full rounded-full bg-brand-500 transition-all" style={{ width: `${progress}%` }} />
        </div>
        <div className="mt-2 flex justify-between text-xs text-surface-500">
          <span>~{path.estimatedWeeks} weeks estimated</span>
          <span>Started {new Date(path.startedAt).toLocaleDateString()}</span>
        </div>
      </div>

      {/* Game Mode XP Bar */}
      {gameMode && (
        <div className="mt-3 card border-brand-500/20 bg-brand-500/5 py-3 px-4">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-brand-300">Level {gameLevel} — {rank}</span>
            <span className="text-surface-400">{xp} XP</span>
          </div>
          <div className="mt-1.5 h-2 rounded-full bg-surface-700 overflow-hidden">
            <div className="game-xp-bar h-full rounded-full transition-all duration-500" style={{ width: `${xpProgress}%` }} />
          </div>
        </div>
      )}

      {/* Level Stepper */}
      <div className="mt-8">
        <div className="flex items-center gap-2">
          {LEVELS.map((level, i) => {
            const stats = levelStats[level];
            const isActive = activeLevel === level;
            const isUnlocked = i <= LEVELS.indexOf(path.currentLevel);
            const LevelIcon = DIFFICULTY_ICONS[level] || Sparkles;

            return (
              <div key={level} className="flex items-center gap-2 flex-1">
                <button
                  onClick={() => isUnlocked && stats.total > 0 && setActiveLevel(level)}
                  disabled={!isUnlocked || stats.total === 0}
                  className={`flex-1 rounded-xl border p-3 transition-all text-left ${
                    isActive
                      ? `${DIFFICULTY_BG[level]} border`
                      : isUnlocked && stats.total > 0
                      ? "border-surface-700 bg-surface-800 hover:border-surface-600 cursor-pointer"
                      : "border-surface-800 bg-surface-900 opacity-50 cursor-not-allowed"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {isUnlocked ? (
                      <LevelIcon className={`h-4 w-4 ${isActive ? DIFFICULTY_COLORS[level] : "text-surface-500"}`} />
                    ) : (
                      <Lock className="h-4 w-4 text-surface-600" />
                    )}
                    <span className={`text-xs font-semibold uppercase tracking-wide ${isActive ? "" : "text-surface-400"}`}>
                      {level}
                    </span>
                  </div>
                  {stats.total > 0 && (
                    <div className="mt-1.5 flex items-center gap-1.5">
                      <div className="flex-1 h-1.5 rounded-full bg-surface-700 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all ${
                            level === "BEGINNER" ? "bg-green-500" :
                            level === "INTERMEDIATE" ? "bg-yellow-500" : "bg-red-500"
                          }`}
                          style={{ width: `${stats.total > 0 ? (stats.completed / stats.total) * 100 : 0}%` }}
                        />
                      </div>
                      <span className="text-[10px] text-surface-500 shrink-0">{stats.completed}/{stats.total}</span>
                    </div>
                  )}
                  {stats.total === 0 && isUnlocked && (
                    <p className="mt-1 text-[10px] text-surface-600">No topics</p>
                  )}
                </button>
                {i < LEVELS.length - 1 && (
                  <ChevronRight className="h-4 w-4 text-surface-600 shrink-0" />
                )}
              </div>
            );
          })}
        </div>

        {/* Advance to next level banner */}
        {canAdvance && (
          <div className="mt-4 card border-brand-500/30 bg-brand-500/5">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500/20">
                  <ArrowUpCircle className="h-5 w-5 text-brand-400" />
                </div>
                <div>
                  <p className="text-sm font-semibold">{path.currentLevel} level complete!</p>
                  <p className="text-xs text-surface-400">
                    Unlock {LEVELS[currentLevelIdx + 1]} topics to continue your journey.
                  </p>
                </div>
              </div>
              <button onClick={handleAdvance} disabled={advancing} className="btn-primary text-sm gap-2 shrink-0">
                {advancing ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowUpCircle className="h-4 w-4" />}
                Advance to {LEVELS[currentLevelIdx + 1]}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Search topics */}
      <div className="relative mt-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-surface-500" />
        <input
          type="text"
          placeholder="Search topics…"
          value={topicSearch}
          onChange={(e) => setTopicSearch(e.target.value)}
          className="w-full rounded-xl border border-surface-700 bg-surface-800 py-2 pl-10 pr-4 text-sm placeholder:text-surface-500 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
        />
      </div>

      {/* Nodes list — grouped by module */}
      <div className="mt-4 space-y-6">
        {pagedNodes.length === 0 && (
          <div className="card text-center py-12">
            <p className="text-surface-500">No topics at this level yet.</p>
          </div>
        )}
        {(() => {
          // Group pagedNodes by parent module
          const groups: { key: string; parent: PathNode["roadmapTopic"]["parent"] | null; nodes: { node: PathNode; globalIdx: number }[] }[] = [];
          pagedNodes.forEach((node, idx) => {
            const parentKey = node.roadmapTopic.parent?.id || "__standalone__";
            const globalIdx = (page - 1) * ITEMS_PER_PAGE + idx + 1;
            let group = groups.find((g) => g.key === parentKey);
            if (!group) {
              group = { key: parentKey, parent: node.roadmapTopic.parent || null, nodes: [] };
              groups.push(group);
            }
            group.nodes.push({ node, globalIdx });
          });

          return groups.map((group) => {
            const moduleCompleted = group.nodes.filter((n) => n.node.status === "COMPLETED" || n.node.status === "SKIPPED").length;
            const moduleTotal = group.nodes.length;
            const moduleProgress = moduleTotal > 0 ? Math.round((moduleCompleted / moduleTotal) * 100) : 0;
            const allDone = moduleCompleted === moduleTotal;

            return (
              <div key={group.key} className="space-y-3">
                {/* Module header */}
                {group.parent && (
                  <div className={`flex items-center gap-3 px-2 ${allDone ? "opacity-60" : ""}`}>
                    <div className={`flex h-8 w-8 items-center justify-center rounded-lg border ${
                      allDone ? "border-green-500/30 bg-green-500/10" : "border-brand-500/30 bg-brand-500/10"
                    }`}>
                      <BookOpen className={`h-4 w-4 ${allDone ? "text-green-400" : "text-brand-400"}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className={`text-sm font-semibold ${allDone ? "text-surface-500" : "text-surface-200"}`}>{group.parent.title}</h3>
                        <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded ${
                          allDone ? "bg-green-500/10 text-green-400" : "bg-surface-700 text-surface-400"
                        }`}>
                          {moduleCompleted}/{moduleTotal}
                        </span>
                      </div>
                      {group.parent.description && (
                        <p className="text-xs text-surface-500 truncate">{group.parent.description}</p>
                      )}
                    </div>
                    <div className="w-20 h-1.5 rounded-full bg-surface-700 shrink-0">
                      <div className={`h-full rounded-full transition-all ${allDone ? "bg-green-500" : "bg-brand-500"}`} style={{ width: `${moduleProgress}%` }} />
                    </div>
                  </div>
                )}

                {/* Module's child nodes */}
                <div className={`space-y-2 ${group.parent ? "ml-5 border-l-2 border-surface-700/50 pl-4" : ""}`}>
                  {group.nodes.map(({ node, globalIdx }) => {
          const topic = node.roadmapTopic;
          const isExpanded = expandedNode === node.id;
          const resources = topic.resourceLinks || [];
          const StatusIcon = STATUS_ICONS[node.status] || Square;
          const statusColor = STATUS_COLORS[node.status] || "text-surface-500";

          return (
            <div key={node.id} className={`card transition-all ${
              node.status === "COMPLETED" ? "border-green-500/20 bg-green-500/5" :
              node.status === "IN_PROGRESS" ? "border-brand-500/30 bg-brand-500/5" : ""
            }`}>
              <div
                className="flex items-center gap-3 cursor-pointer select-none"
                onClick={() => setExpandedNode(isExpanded ? null : node.id)}
              >
                <StatusIcon className={`h-5 w-5 shrink-0 ${statusColor}`} />
                <span className="text-xs text-surface-600 font-mono shrink-0 w-6">{globalIdx}</span>
                <div className="flex-1 min-w-0">
                  <h3 className={`font-medium ${node.status === "COMPLETED" ? "line-through text-surface-500" : ""}`}>
                    {topic.title}
                    {topic.isOptional && <span className="ml-2 text-xs text-surface-500">(optional)</span>}
                  </h3>
                  <div className="flex gap-3 mt-0.5">
                    <span className="text-xs text-surface-500">~{topic.estimatedMinutes}min</span>
                    {gameMode && node.status !== "COMPLETED" && (
                      <span className="text-xs font-semibold text-brand-400">
                        +{topic.difficulty === "ADVANCED" ? 50 : topic.difficulty === "INTERMEDIATE" ? 30 : 15} XP
                      </span>
                    )}
                    {resources.length > 0 && (
                      <span className="inline-flex items-center gap-1 text-xs text-surface-500">
                        <Paperclip className="h-3 w-3" /> {resources.length} resources
                      </span>
                    )}
                  </div>
                </div>
                <ChevronDown className={`h-4 w-4 text-surface-500 transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`} />
              </div>

              {isExpanded && (
                <div className="mt-4 border-t border-surface-700 pt-4 space-y-4">
                  {topic.description && (
                    <p className="text-sm text-surface-300">{topic.description}</p>
                  )}
                  {topic.content && (
                    <div className="rounded-lg bg-surface-800 p-4 text-sm text-surface-300 whitespace-pre-wrap">
                      {topic.content}
                    </div>
                  )}

                  {/* Resources — click opens in-app viewer */}
                  {resources.length > 0 && (
                    <div>
                      <h4 className="inline-flex items-center gap-1.5 text-sm font-medium text-surface-300 mb-2">
                        <BookOpen className="h-4 w-4 text-brand-400" /> Learning Resources
                      </h4>
                      <div className="space-y-2">
                        {resources.map((res, i) => {
                          const ResIcon = RESOURCE_TYPE_ICONS[res.type] || Link2;
                          return (
                            <div key={i} className="flex items-center gap-2">
                              <button
                                onClick={(e) => { e.stopPropagation(); openResource(res.url, res.title); }}
                                className="flex items-center gap-2.5 flex-1 rounded-lg border border-surface-700 bg-surface-800 px-3 py-2.5 text-sm hover:border-brand-500/40 transition-all group text-left"
                              >
                                <ResIcon className="h-4 w-4 text-surface-400 group-hover:text-brand-400 shrink-0 transition-colors" />
                                <span className="text-brand-300 group-hover:underline flex-1 truncate">{res.title}</span>
                                <span className="text-[10px] text-surface-500 uppercase tracking-wide shrink-0">{res.type}</span>
                              </button>
                              <a
                                href={res.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="flex h-9 w-9 items-center justify-center rounded-lg border border-surface-700 text-surface-500 hover:text-brand-400 hover:border-brand-500/30 transition-colors shrink-0"
                                title="Open in new tab"
                              >
                                <ExternalLink className="h-3.5 w-3.5" />
                              </a>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {topic.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {topic.tags.map((tag) => (
                        <span key={tag} className="rounded-full bg-surface-800 border border-surface-700 px-2 py-0.5 text-[10px] text-surface-400">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="flex gap-2 pt-2">
                    {node.status === "NOT_STARTED" && (
                      <button onClick={() => updateStatus(node.id, "IN_PROGRESS")} disabled={updatingNode === node.id} className="btn-primary text-xs py-1.5 gap-1.5">
                        {updatingNode === node.id ? <Loader2 className="h-3 w-3 animate-spin" /> : <Play className="h-3 w-3" />}
                        Start Learning
                      </button>
                    )}
                    {node.status === "IN_PROGRESS" && (
                      <button onClick={() => updateStatus(node.id, "COMPLETED")} disabled={updatingNode === node.id} className="btn-primary text-xs py-1.5 gap-1.5">
                        {updatingNode === node.id ? <Loader2 className="h-3 w-3 animate-spin" /> : <Check className="h-3 w-3" />}
                        Mark Complete
                      </button>
                    )}
                    {node.status !== "SKIPPED" && node.status !== "COMPLETED" && (
                      <button onClick={() => updateStatus(node.id, "SKIPPED")} disabled={updatingNode === node.id} className="btn-secondary text-xs py-1.5 gap-1.5">
                        <SkipForward className="h-3 w-3" /> Skip
                      </button>
                    )}
                    {(node.status === "COMPLETED" || node.status === "SKIPPED") && (
                      <button onClick={() => updateStatus(node.id, "NOT_STARTED")} disabled={updatingNode === node.id} className="btn-secondary text-xs py-1.5 gap-1.5">
                        <RotateCcw className="h-3 w-3" /> Reset
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
                  })}
                </div>
              </div>
            );
          });
        })()}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-6 flex items-center justify-center gap-2">
          <button
            onClick={() => setPage(page - 1)}
            disabled={page <= 1}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-surface-700 text-surface-400 hover:text-brand-400 hover:border-brand-500/30 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              onClick={() => setPage(p)}
              className={`flex h-9 w-9 items-center justify-center rounded-lg text-sm font-medium transition-colors ${
                page === p
                  ? "bg-brand-500 text-white"
                  : "border border-surface-700 text-surface-400 hover:text-brand-400 hover:border-brand-500/30"
              }`}
            >
              {p}
            </button>
          ))}
          <button
            onClick={() => setPage(page + 1)}
            disabled={page >= totalPages}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-surface-700 text-surface-400 hover:text-brand-400 hover:border-brand-500/30 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Resource Viewer (Slide-over panel with iframe) */}
      {viewerUrl && (
        <div className="fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setViewerUrl(null)} />
          <div className="relative ml-auto flex h-full w-full max-w-4xl flex-col bg-surface-900 border-l border-surface-700 shadow-2xl animate-in slide-in-from-right">
            <div className="flex items-center justify-between gap-4 border-b border-surface-700 px-4 py-3">
              <div className="flex items-center gap-3 min-w-0">
                <BookOpen className="h-4 w-4 text-brand-400 shrink-0" />
                <span className="text-sm font-medium truncate">{viewerTitle}</span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={viewerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 rounded-lg border border-surface-700 px-3 py-1.5 text-xs text-surface-400 hover:text-brand-400 hover:border-brand-500/30 transition-colors"
                >
                  <ExternalLink className="h-3 w-3" /> Open in new tab
                </a>
                <button
                  onClick={() => setViewerUrl(null)}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-surface-700 text-surface-500 hover:text-white hover:border-surface-500 transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="flex-1 relative">
              <iframe
                src={viewerUrl}
                className="absolute inset-0 h-full w-full bg-white"
                title={viewerTitle}
                sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      )}

      <ConfirmModal
        open={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleDelete}
        title="Delete learning path?"
        message="This will permanently delete this path and all your progress. This action cannot be undone."
        confirmLabel="Delete Path"
        variant="danger"
        loading={deleting}
      />
    </div>
  );
}
