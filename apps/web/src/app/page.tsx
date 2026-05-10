"use client";
import { IT_PROFILES } from "@findmypath/shared";
import { useAuth } from "@/lib/auth";
import {
  Sparkles,
  ClipboardList,
  Cpu,
  TrendingUp,
  ArrowRight,
  Palette,
  Server,
  RefreshCw,
  Zap,
  Smartphone,
  BarChart3,
  Brain,
  ShieldCheck,
  Cloud,
  Database,
  FlaskConical,
  Gamepad2,
  Building2,
  Package,
} from "lucide-react";
import { type LucideIcon } from "lucide-react";

const PROFILE_ICON_MAP: Record<string, LucideIcon> = {
  FRONTEND: Palette, BACKEND: Server, FULLSTACK: RefreshCw, DEVOPS: Zap, MOBILE: Smartphone,
  DATA_SCIENCE: BarChart3, AI_ML: Brain, CYBER_SECURITY: ShieldCheck, CLOUD: Cloud, DATABASE: Database,
  QA: FlaskConical, GAME_DEV: Gamepad2, SYSTEM_DESIGN: Building2, OTHER: Package,
};

export default function HomePage() {
  const { user, loading } = useAuth();

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden py-24 px-6">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-950/50 via-surface-900 to-surface-950" />
        <div className="relative mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-500/30 bg-brand-500/10 px-4 py-1.5 text-sm text-brand-300">
            <Sparkles className="h-4 w-4" /> Personalized IT Learning Paths
          </div>
          {!loading && user ? (
            <>
              <h1 className="text-5xl font-extrabold leading-tight tracking-tight sm:text-6xl">
                Welcome back,{" "}
                <span className="bg-gradient-to-r from-brand-400 to-cyan-400 bg-clip-text text-transparent">
                  {user.firstName}
                </span>
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-lg text-surface-300">
                Continue your learning journey or explore new roadmaps to expand your skills.
              </p>
              <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
                <a href="/dashboard" className="btn-primary px-8 py-3 text-base gap-2">
                  Go to Dashboard <ArrowRight className="h-4 w-4" />
                </a>
                <a href="/roadmaps" className="btn-secondary px-8 py-3 text-base">
                  Explore Roadmaps
                </a>
              </div>
            </>
          ) : (
            <>
              <h1 className="text-5xl font-extrabold leading-tight tracking-tight sm:text-6xl">
                Your career in tech,{" "}
                <span className="bg-gradient-to-r from-brand-400 to-cyan-400 bg-clip-text text-transparent">
                  mapped out
                </span>
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-lg text-surface-300">
                Tell us where you are and where you want to go. We&apos;ll build a personalized,
                step-by-step learning roadmap tailored to your experience, goals, and available time.
              </p>
              <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
                <a href="/register" className="btn-primary px-8 py-3 text-base gap-2">
                  Start Your Journey <ArrowRight className="h-4 w-4" />
                </a>
                <a href="/roadmaps" className="btn-secondary px-8 py-3 text-base">
                  Browse Roadmaps
                </a>
              </div>
            </>
          )}
        </div>
      </section>

      {/* How it works */}
      <section className="border-t border-surface-800 py-20 px-6">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-center text-3xl font-bold">How it works</h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-surface-400">
            Three simple steps to your personalized learning path
          </p>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {[
              { step: "01", Icon: ClipboardList, title: "Tell us about you", desc: "Your current role, skills, experience level, and career goals." },
              { step: "02", Icon: Cpu, title: "We build your path", desc: "Our engine filters and prioritizes topics based on your profile, skipping what you know." },
              { step: "03", Icon: TrendingUp, title: "Learn & track progress", desc: "Follow your personalized roadmap, take quizzes, and watch your skills grow." },
            ].map((item) => (
              <div key={item.step} className="card group hover:border-brand-500/50 transition-all">
                <div className="mb-4 text-xs font-bold uppercase tracking-widest text-brand-400">
                  Step {item.step}
                </div>
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-500/10 border border-brand-500/20 text-brand-400 group-hover:bg-brand-500/20 transition-colors">
                  <item.Icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm text-surface-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* IT Profiles */}
      <section className="border-t border-surface-800 py-20 px-6">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-center text-3xl font-bold">Choose your path</h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-surface-400">
            We support roadmaps for all major IT career profiles
          </p>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {IT_PROFILES.filter((p) => p.value !== "OTHER").map((profile) => {
              const Icon = PROFILE_ICON_MAP[profile.value] || Package;
              return (
                <a
                  key={profile.value}
                  href={`/roadmaps?profile=${profile.value}`}
                  className="card flex items-center gap-3 hover:border-brand-500/50 transition-all group cursor-pointer"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-500/10 text-brand-400 group-hover:bg-brand-500/20 transition-colors">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-sm font-medium group-hover:text-brand-300 transition-colors">
                    {profile.label}
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-surface-800 bg-gradient-to-b from-surface-900 to-brand-950/30 py-20 px-6">
        <div className="mx-auto max-w-2xl text-center">
          {!loading && user ? (
            <>
              <h2 className="text-3xl font-bold">Keep going, {user.firstName}!</h2>
              <p className="mt-4 text-surface-400">
                Every topic you complete brings you closer to your goals.
              </p>
              <a href="/dashboard" className="btn-primary mt-8 inline-flex gap-2 px-10 py-3 text-base">
                Continue Learning <ArrowRight className="h-4 w-4" />
              </a>
            </>
          ) : (
            <>
              <h2 className="text-3xl font-bold">Ready to find your path?</h2>
              <p className="mt-4 text-surface-400">
                Join thousands of developers leveling up with personalized roadmaps.
              </p>
              <a href="/register" className="btn-primary mt-8 inline-flex gap-2 px-10 py-3 text-base">
                Get Started Free <ArrowRight className="h-4 w-4" />
              </a>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
