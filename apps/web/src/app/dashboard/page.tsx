"use client";
import { useAuth } from "@/lib/auth";
import { api } from "@/lib/api";
import { useEffect, useState } from "react";
import {
  Route,
  CheckCircle2,
  BookOpen,
  Trophy,
  MapPinned,
  Lock,
  ClipboardEdit,
  Plus,
  ArrowRight,
  Loader2,
} from "lucide-react";
import { type LucideIcon } from "lucide-react";
import { useGameMode } from "@/lib/game-mode";

type LearningPath = {
  id: string;
  title: string;
  status: string;
  progressPercent: number;
  estimatedWeeks: number;
  startedAt: string;
  roadmap: { title: string; slug: string };
  _count?: { nodes: number };
  nodes?: { status: string }[];
};

export default function DashboardPage() {
  const { user, token, loading: authLoading } = useAuth();
  const [paths, setPaths] = useState<LearningPath[]>([]);
  const [loading, setLoading] = useState(true);
  const { gameMode, level, rank, xp, xpProgress, xpToNextLevel } = useGameMode();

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

  if (authLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 text-brand-400 animate-spin" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-6">
        <div className="card max-w-md text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-surface-700/50">
            <Lock className="h-7 w-7 text-surface-400" />
          </div>
          <h1 className="text-2xl font-bold">Sign in to view your dashboard</h1>
          <p className="mt-2 text-surface-400 text-sm">
            Track your progress, manage learning paths, and see your growth over time.
          </p>
          <div className="mt-6 flex gap-3 justify-center">
            <a href="/login" className="btn-primary">Log in</a>
            <a href="/register" className="btn-secondary">Create account</a>
          </div>
        </div>
      </div>
    );
  }

  // If onboarding not completed, redirect
  if (user.profile && !user.profile.onboardingCompleted) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-6">
        <div className="card max-w-md text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-yellow-500/10 border border-yellow-500/20">
            <ClipboardEdit className="h-7 w-7 text-yellow-400" />
          </div>
          <h1 className="text-2xl font-bold">Complete your profile</h1>
          <p className="mt-2 text-surface-400 text-sm">
            Tell us about your skills and goals so we can create your personalized learning path.
          </p>
          <a href="/onboarding" className="btn-primary mt-6 inline-flex gap-2">
            Start Onboarding <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    );
  }

  const activePaths = paths.filter((p) => p.status === "ACTIVE");
  const completedPaths = paths.filter((p) => p.status === "COMPLETED");
  const totalNodes = paths.reduce((sum, p) => sum + (p.nodes?.length || 0), 0);
  const completedNodes = paths.reduce(
    (sum, p) => sum + (p.nodes?.filter((n) => n.status === "COMPLETED").length || 0),
    0
  );

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      {/* Welcome header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">
            Welcome back, {user.firstName}
            {gameMode && <span className="ml-2 text-lg">{rank}</span>}
          </h1>
          <p className="mt-1 text-surface-400">
            {user.profile?.targetRole
              ? `Working towards: ${user.profile.targetRole.replace(/_/g, " ")}`
              : "Track your learning progress"}
          </p>
        </div>
        <a href="/roadmaps" className="btn-primary hidden sm:inline-flex gap-1.5">
          <Plus className="h-4 w-4" /> New Path
        </a>
      </div>

      {/* Game Mode XP Bar */}
      {gameMode && (
        <div className="mt-4 card game-mode-glow border-brand-500/20 bg-brand-500/5">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500/20 game-float">
                <Trophy className="h-5 w-5 text-brand-400" />
              </div>
              <div>
                <span className="font-bold text-brand-300">Level {level}</span>
                <span className="ml-2 text-surface-400">{rank}</span>
              </div>
            </div>
            <span className="text-surface-400">{xp} XP</span>
          </div>
          <div className="mt-3 h-3 rounded-full bg-surface-700 overflow-hidden">
            <div className="game-xp-bar h-full rounded-full transition-all duration-500" style={{ width: `${xpProgress}%` }} />
          </div>
          <div className="mt-1 flex justify-between text-[10px] text-surface-500">
            <span>Level {level}</span>
            <span>{xpToNextLevel - Math.round(xpToNextLevel * xpProgress / 100)} XP to Level {level + 1}</span>
          </div>
        </div>
      )}

      {/* Stats */}
      <div className="mt-8 grid gap-4 sm:grid-cols-4">
        {([
          { label: "Active Paths", value: String(activePaths.length), Icon: Route, color: "text-blue-400 bg-blue-500/10 border-blue-500/20" },
          { label: "Topics Completed", value: String(completedNodes), Icon: CheckCircle2, color: "text-green-400 bg-green-500/10 border-green-500/20" },
          { label: "Total Topics", value: String(totalNodes), Icon: BookOpen, color: "text-purple-400 bg-purple-500/10 border-purple-500/20" },
          { label: "Paths Finished", value: String(completedPaths.length), Icon: Trophy, color: "text-amber-400 bg-amber-500/10 border-amber-500/20" },
        ] as { label: string; value: string; Icon: LucideIcon; color: string }[]).map((stat) => (
          <div key={stat.label} className="card flex items-center gap-4">
            <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${stat.color}`}>
              <stat.Icon className="h-5 w-5" />
            </div>
            <div>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="text-xs text-surface-400">{stat.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Active Learning Paths */}
      <h2 className="mt-12 text-xl font-semibold">Your Learning Paths</h2>
      {loading ? (
        <div className="mt-4 space-y-4">
          {[1, 2].map((i) => (
            <div key={i} className="card animate-pulse">
              <div className="h-5 w-48 rounded bg-surface-700" />
              <div className="mt-3 h-3 w-32 rounded bg-surface-700" />
              <div className="mt-4 h-2 rounded-full bg-surface-700" />
            </div>
          ))}
        </div>
      ) : paths.length === 0 ? (
        <div className="mt-4 card border-dashed border-surface-600 text-center py-12">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-surface-700/50">
            <MapPinned className="h-7 w-7 text-surface-400" />
          </div>
          <p className="text-surface-400">You haven&apos;t started any learning paths yet.</p>
          <p className="mt-1 text-sm text-surface-500">Browse roadmaps and generate your first personalized path!</p>
          <a href="/roadmaps" className="btn-primary mt-6 inline-flex gap-1.5">
            Browse Roadmaps <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      ) : (
        <div className="mt-4 space-y-4">
          {paths.map((path) => {
            const nodesDone = path.nodes?.filter((n) => n.status === "COMPLETED").length || 0;
            const nodesTotal = path.nodes?.length || 0;
            const progress = nodesTotal > 0 ? Math.round((nodesDone / nodesTotal) * 100) : 0;
            return (
              <a
                key={path.id}
                href={`/paths/${path.id}`}
                className="card block hover:border-brand-500/40 transition-all cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold">{path.title}</h3>
                    <p className="text-sm text-surface-400">
                      {nodesDone}/{nodesTotal} topics completed • ~{path.estimatedWeeks} weeks
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      path.status === "ACTIVE"
                        ? "bg-green-500/10 text-green-400 border border-green-500/30"
                        : path.status === "COMPLETED"
                          ? "bg-brand-500/10 text-brand-400 border border-brand-500/30"
                          : "bg-surface-700 text-surface-400"
                    }`}
                  >
                    {path.status}
                  </span>
                </div>
                <div className="mt-4 h-2 rounded-full bg-surface-700">
                  <div
                    className="h-full rounded-full bg-brand-500 transition-all"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <div className="mt-2 text-right text-xs text-surface-400">{progress}%</div>
              </a>
            );
          })}
        </div>
      )}

      {/* Generate new path CTA */}
      {paths.length > 0 && (
        <div className="mt-8 card border-dashed border-surface-600 text-center">
          <p className="text-surface-400">Want to learn something new?</p>
          <a href="/roadmaps" className="btn-primary mt-4 inline-flex gap-1.5">
            <Plus className="h-4 w-4" /> Generate New Path
          </a>
        </div>
      )}

      {/* Skills overview */}
      {user.profile?.knownTechnologies && user.profile.knownTechnologies.length > 0 && (
        <div className="mt-12">
          <h2 className="text-xl font-semibold">Your Skills</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {user.profile.knownTechnologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-surface-600 bg-surface-800 px-3 py-1 text-xs text-surface-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
