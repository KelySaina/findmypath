"use client";
import { useAuth } from "@/lib/auth";
import { useState, useRef, useEffect } from "react";
import {
  Compass,
  LayoutDashboard,
  Route,
  Settings,
  ClipboardEdit,
  LogOut,
  ChevronDown,
  Map,
  LogIn,
  Rocket,
  Gamepad2,
} from "lucide-react";
import { useGameMode } from "@/lib/game-mode";

export function Navbar() {
  const { user, loading, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const initials = user ? `${user.firstName[0]}${user.lastName[0]}`.toUpperCase() : "";
  const { gameMode, level, rank, xpProgress } = useGameMode();

  return (
    <nav className="sticky top-0 z-50 border-b border-surface-700 bg-surface-900/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <a href="/" className="flex items-center gap-2.5 text-xl font-bold group">
          <Compass className="h-6 w-6 text-brand-400 group-hover:rotate-45 transition-transform duration-300" />
          <span className="bg-gradient-to-r from-brand-400 to-brand-200 bg-clip-text text-transparent">
            FindMyPath
          </span>
        </a>

        <div className="flex items-center gap-6">
          <a href="/roadmaps" className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-surface-300 hover:text-white hover:bg-surface-800 transition-all">
            <Map className="h-4 w-4" />
            <span className="hidden sm:inline">Roadmaps</span>
          </a>

          {loading ? (
            <div className="h-8 w-8 rounded-full bg-surface-700 animate-pulse" />
          ) : user ? (
            <>
              <a href="/dashboard" className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-surface-300 hover:text-white hover:bg-surface-800 transition-all">
                <LayoutDashboard className="h-4 w-4" />
                <span className="hidden sm:inline">Dashboard</span>
              </a>
              <a href="/paths" className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-surface-300 hover:text-white hover:bg-surface-800 transition-all">
                <Route className="h-4 w-4" />
                <span className="hidden sm:inline">My Paths</span>
              </a>
              <div className="relative" ref={menuRef}>
                {gameMode && (
                  <div className="absolute -top-1 -left-14 flex items-center gap-1.5 rounded-full border border-brand-500/30 bg-brand-500/10 px-2 py-0.5">
                    <Gamepad2 className="h-3 w-3 text-brand-400" />
                    <span className="text-[10px] font-bold text-brand-300">Lv.{level}</span>
                  </div>
                )}
                <button
                  onClick={() => setMenuOpen(!menuOpen)}
                  className="flex items-center gap-2 rounded-full border border-surface-600 bg-surface-800 px-3 py-1.5 text-sm hover:border-brand-500/50 transition-all"
                >
                  {user.avatarUrl ? (
                    <img src={user.avatarUrl} alt="" className="h-6 w-6 rounded-full object-cover" />
                  ) : (
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-600 text-xs font-bold text-white">
                      {initials}
                    </div>
                  )}
                  <span className="hidden sm:inline text-surface-200">{user.firstName}</span>
                  <ChevronDown className={`h-3.5 w-3.5 text-surface-400 transition-transform duration-200 ${menuOpen ? "rotate-180" : ""}`} />
                </button>

                {menuOpen && (
                  <div className="absolute right-0 mt-2 w-56 rounded-lg border border-surface-700 bg-surface-800 py-2 shadow-xl">
                    <div className="border-b border-surface-700 px-4 py-2">
                      <p className="text-sm font-medium text-white">{user.firstName} {user.lastName}</p>
                      <p className="text-xs text-surface-400">{user.email}</p>
                    </div>
                    <a href="/dashboard" className="flex items-center gap-2.5 px-4 py-2 text-sm text-surface-300 hover:bg-surface-700 hover:text-white transition-colors">
                      <LayoutDashboard className="h-4 w-4 text-surface-400" /> Dashboard
                    </a>
                    <a href="/paths" className="flex items-center gap-2.5 px-4 py-2 text-sm text-surface-300 hover:bg-surface-700 hover:text-white transition-colors">
                      <Route className="h-4 w-4 text-surface-400" /> My Paths
                    </a>
                    <a href="/settings" className="flex items-center gap-2.5 px-4 py-2 text-sm text-surface-300 hover:bg-surface-700 hover:text-white transition-colors">
                      <Settings className="h-4 w-4 text-surface-400" /> Settings
                    </a>
                    {user.profile && !user.profile.onboardingCompleted && (
                      <a href="/onboarding" className="flex items-center gap-2.5 px-4 py-2 text-sm text-yellow-400 hover:bg-surface-700 transition-colors">
                        <ClipboardEdit className="h-4 w-4" /> Complete Onboarding
                      </a>
                    )}
                    <div className="border-t border-surface-700 mt-1 pt-1">
                      <button
                        onClick={logout}
                        className="flex w-full items-center gap-2.5 px-4 py-2 text-left text-sm text-red-400 hover:bg-surface-700 transition-colors"
                      >
                        <LogOut className="h-4 w-4" /> Log out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="flex items-center gap-2 ml-2">
              <a href="/login" className="btn-secondary text-xs gap-1.5">
                <LogIn className="h-3.5 w-3.5" /> Log in
              </a>
              <a href="/register" className="btn-primary text-xs gap-1.5">
                <Rocket className="h-3.5 w-3.5" /> Get Started
              </a>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
