"use client";
import { useAuth } from "@/lib/auth";
import { api } from "@/lib/api";
import { useEffect, useState } from "react";
import {
  User, Mail, Calendar, Clock, Briefcase, Code2, GraduationCap,
  Save, Loader2, Shield, ChevronDown, Search, Gamepad2,
} from "lucide-react";
import { useToast } from "@/components/Toast";
import { useGameMode } from "@/lib/game-mode";

const EXPERIENCE_LEVELS = ["BEGINNER", "INTERMEDIATE", "ADVANCED"];
const TARGET_ROLES = [
  "FRONTEND", "BACKEND", "FULLSTACK", "DEVOPS", "MOBILE",
  "DATA_SCIENCE", "AI_ML", "CYBER_SECURITY", "CLOUD", "DATABASE",
  "QA", "GAME_DEV", "SYSTEM_DESIGN", "OTHER",
];
const TECH_OPTIONS = [
  "HTML", "CSS", "JavaScript", "TypeScript", "React", "Vue", "Angular", "Svelte", "Next.js",
  "Node.js", "Express", "Fastify", "Python", "Django", "Flask", "FastAPI",
  "Java", "Spring", "Go", "Rust", "C#", ".NET", "PHP", "Laravel", "Ruby", "Rails",
  "PostgreSQL", "MySQL", "MongoDB", "Redis", "Docker", "Kubernetes",
  "AWS", "GCP", "Azure", "Git", "Linux", "GraphQL", "REST",
  "TensorFlow", "PyTorch", "React Native", "Flutter", "Swift", "Kotlin",
];

type UserData = {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  createdAt: string;
  profile?: {
    experienceLevel: string;
    targetRole: string;
    weeklyHoursAvailable: number;
    knownTechnologies: string[];
    learningGoals: string[];
    preferredLearningStyle: string;
  };
};

export default function SettingsPage() {
  const { user, token, loading: authLoading } = useAuth();
  const [userData, setUserData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();
  const { gameMode, toggleGameMode, level, rank, xp, xpProgress, xpToNextLevel } = useGameMode();

  // Profile form
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);

  // Preferences form
  const [experienceLevel, setExperienceLevel] = useState("BEGINNER");
  const [targetRole, setTargetRole] = useState("FULLSTACK");
  const [weeklyHours, setWeeklyHours] = useState(10);
  const [knownTechs, setKnownTechs] = useState<string[]>([]);
  const [savingPrefs, setSavingPrefs] = useState(false);
  const [techSearch, setTechSearch] = useState("");

  useEffect(() => {
    if (!token) return;
    (async () => {
      try {
        const res: any = await api.getMe(token);
        const data = res.data || res;
        setUserData(data);
        setFirstName(data.firstName || "");
        setLastName(data.lastName || "");
        if (data.profile) {
          setExperienceLevel(data.profile.experienceLevel || "BEGINNER");
          setTargetRole(data.profile.targetRole || "FULLSTACK");
          setWeeklyHours(data.profile.weeklyHoursAvailable || 10);
          setKnownTechs(data.profile.knownTechnologies || []);
        }
      } catch {}
      setLoading(false);
    })();
  }, [token]);

  const saveProfile = async () => {
    if (!token) return;
    setSavingProfile(true);
    try {
      await api.updateMe(token, { firstName, lastName });
      toast("Profile updated!", "success");
    } catch (err: any) {
      toast(err.message || "Failed to update", "error");
    }
    setSavingProfile(false);
  };

  const savePreferences = async () => {
    if (!token) return;
    setSavingPrefs(true);
    try {
      await api.submitOnboarding(token, {
        experienceLevel,
        targetRole,
        weeklyHoursAvailable: weeklyHours,
        knownTechnologies: knownTechs,
        learningGoals: userData?.profile?.learningGoals || [],
        preferredLearningStyle: userData?.profile?.preferredLearningStyle || "MIXED",
      });
      toast("Preferences updated!", "success");
    } catch (err: any) {
      toast(err.message || "Failed to update", "error");
    }
    setSavingPrefs(false);
  };

  const toggleTech = (tech: string) => {
    setKnownTechs((prev) =>
      prev.includes(tech) ? prev.filter((t) => t !== tech) : [...prev, tech]
    );
  };

  if (authLoading || loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 text-brand-400 animate-spin" />
      </div>
    );
  }

  if (!userData) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-surface-400">Please log in to access settings.</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="text-3xl font-bold">Settings</h1>
      <p className="mt-1 text-surface-400">Manage your account and learning preferences</p>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {/* ── Left Column ── */}
        <div className="space-y-6">
          {/* Account Info */}
          <div className="card">
            <h2 className="flex items-center gap-2 text-lg font-semibold">
              <Shield className="h-5 w-5 text-brand-400" /> Account
            </h2>
            <div className="mt-4 space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <Mail className="h-4 w-4 text-surface-500" />
                <span className="text-surface-400">Email</span>
                <span className="ml-auto font-medium truncate max-w-[180px]">{userData.email}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Calendar className="h-4 w-4 text-surface-500" />
                <span className="text-surface-400">Member since</span>
                <span className="ml-auto font-medium">{new Date(userData.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
          </div>

          {/* Profile */}
          <div className="card">
            <h2 className="flex items-center gap-2 text-lg font-semibold">
              <User className="h-5 w-5 text-brand-400" /> Profile
            </h2>
            <div className="mt-4 space-y-4">
              <div>
                <label className="text-sm text-surface-400">First Name</label>
                <input
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-surface-700 bg-surface-800 px-4 py-2.5 text-sm focus:border-brand-500 focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="text-sm text-surface-400">Last Name</label>
                <input
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-surface-700 bg-surface-800 px-4 py-2.5 text-sm focus:border-brand-500 focus:outline-none transition-colors"
                />
              </div>
              <button onClick={saveProfile} disabled={savingProfile} className="btn-primary text-sm gap-2 w-full justify-center">
                {savingProfile ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                Save Profile
              </button>
            </div>
          </div>

          {/* Experience & Role */}
          <div className="card">
            <h2 className="flex items-center gap-2 text-lg font-semibold">
              <Briefcase className="h-5 w-5 text-brand-400" /> Role & Level
            </h2>
            <div className="mt-4 space-y-4">
              <div>
                <label className="text-sm text-surface-400">Experience Level</label>
                <div className="mt-2 flex gap-2">
                  {EXPERIENCE_LEVELS.map((level) => (
                    <button
                      key={level}
                      onClick={() => setExperienceLevel(level)}
                      className={`flex-1 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                        experienceLevel === level
                          ? level === "BEGINNER" ? "border-green-500/50 bg-green-500/10 text-green-400"
                          : level === "INTERMEDIATE" ? "border-yellow-500/50 bg-yellow-500/10 text-yellow-400"
                          : "border-red-500/50 bg-red-500/10 text-red-400"
                          : "border-surface-700 bg-surface-800 text-surface-400 hover:border-surface-600"
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-sm text-surface-400">Target Role</label>
                <div className="relative mt-2">
                  <select
                    value={targetRole}
                    onChange={(e) => setTargetRole(e.target.value)}
                    className="w-full appearance-none rounded-lg border border-surface-700 bg-surface-800 px-4 py-2.5 pr-10 text-sm focus:border-brand-500 focus:outline-none transition-colors"
                  >
                    {TARGET_ROLES.map((role) => (
                      <option key={role} value={role}>{role.replace(/_/g, " ")}</option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-surface-500" />
                </div>
              </div>
              <div>
                <label className="text-sm text-surface-400 flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" /> Weekly Hours
                </label>
                <div className="mt-2 flex items-center gap-3">
                  <input
                    type="range"
                    min={1}
                    max={40}
                    value={weeklyHours}
                    onChange={(e) => setWeeklyHours(parseInt(e.target.value))}
                    className="flex-1 accent-brand-500"
                  />
                  <span className="w-14 rounded-lg border border-surface-700 bg-surface-800 py-1.5 text-center text-sm font-semibold text-brand-400">
                    {weeklyHours}h
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Right Column (spans 2) ── */}
        <div className="lg:col-span-2 space-y-6">
          {/* Game Mode Toggle */}
          <div className={`card transition-all ${gameMode ? "game-mode-glow border-brand-500/30" : ""}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                  gameMode ? "bg-brand-500/20 game-pulse" : "bg-surface-700/50"
                }`}>
                  <Gamepad2 className={`h-5 w-5 ${gameMode ? "text-brand-400" : "text-surface-400"}`} />
                </div>
                <div>
                  <h2 className="font-semibold">Game Mode</h2>
                  <p className="text-xs text-surface-400">
                    {gameMode ? "XP, levels, ranks & confetti enabled!" : "Earn XP, level up, and unlock ranks"}
                  </p>
                </div>
              </div>
              <button
                onClick={toggleGameMode}
                className={`relative h-7 w-12 rounded-full transition-colors ${
                  gameMode ? "bg-brand-500" : "bg-surface-600"
                }`}
              >
                <div className={`absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition-transform ${
                  gameMode ? "translate-x-5" : "translate-x-0.5"
                }`} />
              </button>
            </div>
            {gameMode && (
              <div className="mt-4 rounded-xl border border-brand-500/20 bg-brand-500/5 p-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold">{rank}</span>
                  <span className="text-surface-400">Level {level}</span>
                </div>
                <div className="mt-2 h-3 rounded-full bg-surface-700 overflow-hidden">
                  <div className="game-xp-bar h-full rounded-full transition-all" style={{ width: `${xpProgress}%` }} />
                </div>
                <div className="mt-1 flex justify-between text-[10px] text-surface-500">
                  <span>{xp} XP total</span>
                  <span>{xpToNextLevel - Math.round(xpToNextLevel * xpProgress / 100)} XP to next level</span>
                </div>
              </div>
            )}
          </div>

          {/* Known Technologies — full width */}
          <div className="card">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-lg font-semibold">
                <Code2 className="h-5 w-5 text-brand-400" /> Known Technologies
              </h2>
              <span className="rounded-full bg-brand-500/10 border border-brand-500/20 px-2.5 py-0.5 text-xs font-semibold text-brand-400">
                {knownTechs.length} selected
              </span>
            </div>
            <p className="mt-1 text-sm text-surface-500">
              Select technologies you already know — these will be skipped when generating learning paths.
            </p>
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
              {TECH_OPTIONS.filter((t) => !techSearch || t.toLowerCase().includes(techSearch.toLowerCase())).map((tech) => (
                <button
                  key={tech}
                  onClick={() => toggleTech(tech)}
                  className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
                    knownTechs.includes(tech)
                      ? "border-brand-500/50 bg-brand-500/15 text-brand-300 shadow-sm shadow-brand-500/10"
                      : "border-surface-700 text-surface-500 hover:border-surface-600 hover:text-surface-300"
                  }`}
                >
                  {tech}
                </button>
              ))}
            </div>
          </div>

          {/* Learning Summary */}
          <div className="card border-brand-500/20 bg-brand-500/5">
            <h2 className="flex items-center gap-2 text-lg font-semibold">
              <GraduationCap className="h-5 w-5 text-brand-400" /> Current Configuration
            </h2>
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="rounded-xl border border-surface-700 bg-surface-800/80 p-3 text-center">
                <p className="text-[11px] text-surface-500 uppercase tracking-wide">Level</p>
                <p className={`mt-1 text-sm font-bold ${
                  experienceLevel === "BEGINNER" ? "text-green-400" :
                  experienceLevel === "INTERMEDIATE" ? "text-yellow-400" : "text-red-400"
                }`}>
                  {experienceLevel}
                </p>
              </div>
              <div className="rounded-xl border border-surface-700 bg-surface-800/80 p-3 text-center">
                <p className="text-[11px] text-surface-500 uppercase tracking-wide">Role</p>
                <p className="mt-1 text-sm font-bold text-brand-400">{targetRole.replace(/_/g, " ")}</p>
              </div>
              <div className="rounded-xl border border-surface-700 bg-surface-800/80 p-3 text-center">
                <p className="text-[11px] text-surface-500 uppercase tracking-wide">Weekly</p>
                <p className="mt-1 text-sm font-bold text-brand-400">{weeklyHours}h / week</p>
              </div>
              <div className="rounded-xl border border-surface-700 bg-surface-800/80 p-3 text-center">
                <p className="text-[11px] text-surface-500 uppercase tracking-wide">Known</p>
                <p className="mt-1 text-sm font-bold text-brand-400">{knownTechs.length} techs</p>
              </div>
            </div>
          </div>

          {/* Save Preferences */}
          <div className="flex justify-end">
            <button onClick={savePreferences} disabled={savingPrefs} className="btn-primary text-sm gap-2 px-6">
              {savingPrefs ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              Save All Preferences
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
