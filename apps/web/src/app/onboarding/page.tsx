"use client";
import { useState } from "react";
import { IT_PROFILES, EXPERIENCE_LEVELS, LEARNING_STYLES, COMMON_TECHNOLOGIES, WEEKLY_HOURS_OPTIONS } from "@findmypath/shared";
import { api } from "@/lib/api";
import {
  Palette, Server, RefreshCw, Zap, Smartphone, BarChart3, Brain,
  ShieldCheck, Cloud, Database, FlaskConical, Gamepad2, Building2, Package,
  ArrowLeft, ArrowRight, Check, X, Loader2, Search,
} from "lucide-react";
import { type LucideIcon } from "lucide-react";
import { useToast } from "@/components/Toast";

const PROFILE_ICON_MAP: Record<string, LucideIcon> = {
  FRONTEND: Palette, BACKEND: Server, FULLSTACK: RefreshCw, DEVOPS: Zap, MOBILE: Smartphone,
  DATA_SCIENCE: BarChart3, AI_ML: Brain, CYBER_SECURITY: ShieldCheck, CLOUD: Cloud, DATABASE: Database,
  QA: FlaskConical, GAME_DEV: Gamepad2, SYSTEM_DESIGN: Building2, OTHER: Package,
};

const STEPS = ["Role", "Experience", "Skills", "Preferences", "Goals"];

export default function OnboardingPage() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    currentRole: "",
    targetRole: "",
    experienceLevel: "",
    preferredLearningStyle: "MIXED",
    weeklyHoursAvailable: 10,
    knownTechnologies: [] as string[],
    goals: [] as string[],
  });
  const [goalInput, setGoalInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [techSearch, setTechSearch] = useState("");
  const { toast } = useToast();

  const toggleTech = (tech: string) => {
    setForm((f) => ({
      ...f,
      knownTechnologies: f.knownTechnologies.includes(tech)
        ? f.knownTechnologies.filter((t) => t !== tech)
        : [...f.knownTechnologies, tech],
    }));
  };

  const addGoal = () => {
    if (goalInput.trim() && form.goals.length < 10) {
      setForm((f) => ({ ...f, goals: [...f.goals, goalInput.trim()] }));
      setGoalInput("");
    }
  };

  const submit = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("accessToken") || "";
      await api.submitOnboarding(token, form);
      toast("Profile saved! Redirecting...", "success");
      window.location.href = "/dashboard";
    } catch {
      toast("Failed to save. Please try again.", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-6 py-12">
      {/* Progress */}
      <div className="mb-10">
        <div className="flex justify-between text-xs text-surface-400 mb-2">
          {STEPS.map((s, i) => (
            <span key={s} className={i <= step ? "text-brand-400 font-semibold" : ""}>{s}</span>
          ))}
        </div>
        <div className="h-1.5 rounded-full bg-surface-700">
          <div
            className="h-full rounded-full bg-brand-500 transition-all duration-300"
            style={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Step 0: Role */}
      {step === 0 && (
        <div>
          <h2 className="text-2xl font-bold">What&apos;s your current role?</h2>
          <p className="mt-2 text-surface-400 text-sm">Select the profile that best describes you now</p>
          <div className="mt-6 grid grid-cols-2 gap-3">
            {IT_PROFILES.map((p) => {
              const Icon = PROFILE_ICON_MAP[p.value] || Package;
              return (
              <button
                key={p.value}
                onClick={() => setForm((f) => ({ ...f, currentRole: p.value }))}
                className={`card text-left text-sm flex items-center gap-3 transition-all ${form.currentRole === p.value ? "border-brand-500 bg-brand-500/10" : "hover:border-surface-500"}`}
              >
                <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${form.currentRole === p.value ? "bg-brand-500/20 text-brand-400" : "bg-surface-700 text-surface-400"} transition-colors`}>
                  <Icon className="h-4 w-4" />
                </div>
                {p.label}
              </button>
              );
            })}
          </div>
          <h3 className="mt-8 text-lg font-semibold">Where do you want to go?</h3>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {IT_PROFILES.map((p) => {
              const Icon = PROFILE_ICON_MAP[p.value] || Package;
              return (
              <button
                key={p.value}
                onClick={() => setForm((f) => ({ ...f, targetRole: p.value }))}
                className={`card text-left text-sm flex items-center gap-3 transition-all ${form.targetRole === p.value ? "border-brand-500 bg-brand-500/10" : "hover:border-surface-500"}`}
              >
                <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${form.targetRole === p.value ? "bg-brand-500/20 text-brand-400" : "bg-surface-700 text-surface-400"} transition-colors`}>
                  <Icon className="h-4 w-4" />
                </div>
                {p.label}
              </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Step 1: Experience */}
      {step === 1 && (
        <div>
          <h2 className="text-2xl font-bold">What&apos;s your experience level?</h2>
          <div className="mt-6 space-y-3">
            {EXPERIENCE_LEVELS.map((l) => (
              <button
                key={l.value}
                onClick={() => setForm((f) => ({ ...f, experienceLevel: l.value }))}
                className={`card w-full text-left transition-all ${form.experienceLevel === l.value ? "border-brand-500 bg-brand-500/10" : "hover:border-surface-500"}`}
              >
                <div className="font-semibold">{l.label}</div>
                <div className="text-sm text-surface-400">{l.description}</div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 2: Skills */}
      {step === 2 && (
        <div>
          <h2 className="text-2xl font-bold">What do you already know?</h2>
          <p className="mt-2 text-surface-400 text-sm">Select technologies you&apos;re comfortable with</p>
          <div className="relative mt-4">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-surface-500" />
            <input
              type="text"
              placeholder="Filter technologies..."
              value={techSearch}
              onChange={(e) => setTechSearch(e.target.value)}
              className="w-full rounded-lg border border-surface-700 bg-surface-800 py-2 pl-9 pr-4 text-sm placeholder:text-surface-600 focus:border-brand-500 focus:outline-none transition-colors"
            />
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {COMMON_TECHNOLOGIES.filter((t) => !techSearch || t.toLowerCase().includes(techSearch.toLowerCase())).map((tech) => (
              <button
                key={tech}
                onClick={() => toggleTech(tech)}
                className={`rounded-full border px-3 py-1 text-xs transition-all ${
                  form.knownTechnologies.includes(tech)
                    ? "border-brand-500 bg-brand-500/20 text-brand-300"
                    : "border-surface-600 text-surface-400 hover:border-surface-400"
                }`}
              >
                {tech}
              </button>
            ))}
          </div>
          <p className="mt-4 text-xs text-surface-500">{form.knownTechnologies.length} selected</p>
        </div>
      )}

      {/* Step 3: Preferences */}
      {step === 3 && (
        <div>
          <h2 className="text-2xl font-bold">Learning preferences</h2>
          <h3 className="mt-6 font-semibold">How do you learn best?</h3>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {LEARNING_STYLES.map((s) => (
              <button
                key={s.value}
                onClick={() => setForm((f) => ({ ...f, preferredLearningStyle: s.value }))}
                className={`card text-left text-sm transition-all ${form.preferredLearningStyle === s.value ? "border-brand-500 bg-brand-500/10" : "hover:border-surface-500"}`}
              >
                <div className="font-semibold">{s.label}</div>
                <div className="text-xs text-surface-400">{s.description}</div>
              </button>
            ))}
          </div>
          <h3 className="mt-8 font-semibold">Weekly time commitment</h3>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {WEEKLY_HOURS_OPTIONS.map((o) => (
              <button
                key={o.value}
                onClick={() => setForm((f) => ({ ...f, weeklyHoursAvailable: o.value }))}
                className={`card text-center text-sm transition-all ${form.weeklyHoursAvailable === o.value ? "border-brand-500 bg-brand-500/10" : "hover:border-surface-500"}`}
              >
                {o.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 4: Goals */}
      {step === 4 && (
        <div>
          <h2 className="text-2xl font-bold">What are your goals?</h2>
          <p className="mt-2 text-surface-400 text-sm">Add up to 10 goals for your learning journey</p>
          <div className="mt-6 flex gap-2">
            <input
              className="input flex-1"
              placeholder="e.g., Build a full-stack SaaS app"
              value={goalInput}
              onChange={(e) => setGoalInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addGoal())}
            />
            <button onClick={addGoal} className="btn-secondary">Add</button>
          </div>
          <div className="mt-4 space-y-2">
            {form.goals.map((goal, i) => (
              <div key={i} className="flex items-center gap-2 rounded-lg bg-surface-800 px-3 py-2 text-sm">
                <span className="flex-1">{goal}</span>
                <button
                  onClick={() => setForm((f) => ({ ...f, goals: f.goals.filter((_, j) => j !== i) }))}
                  className="text-surface-500 hover:text-red-400 transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Navigation */}
      <div className="mt-10 flex justify-between">
        <button
          onClick={() => setStep((s) => s - 1)}
          className="btn-secondary gap-1.5"
          disabled={step === 0}
        >
          <ArrowLeft className="h-4 w-4" /> Back
        </button>
        {step < STEPS.length - 1 ? (
          <button onClick={() => setStep((s) => s + 1)} className="btn-primary gap-1.5">
            Next <ArrowRight className="h-4 w-4" />
          </button>
        ) : (
          <button onClick={submit} className="btn-primary gap-1.5" disabled={loading || form.goals.length === 0}>
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}
            {loading ? "Saving..." : "Complete Setup"}
          </button>
        )}
      </div>
    </div>
  );
}
