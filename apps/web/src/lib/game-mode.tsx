"use client";
import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react";

type GameModeContextType = {
  gameMode: boolean;
  toggleGameMode: () => void;
  xp: number;
  addXp: (amount: number) => void;
  level: number;
  rank: string;
  xpToNextLevel: number;
  xpProgress: number;
  showConfetti: boolean;
  triggerConfetti: () => void;
};

const RANKS = [
  { minLevel: 1, name: "Newbie", emoji: "🌱" },
  { minLevel: 3, name: "Apprentice", emoji: "📘" },
  { minLevel: 5, name: "Coder", emoji: "💻" },
  { minLevel: 8, name: "Developer", emoji: "⚡" },
  { minLevel: 12, name: "Engineer", emoji: "🔧" },
  { minLevel: 16, name: "Architect", emoji: "🏗️" },
  { minLevel: 20, name: "Master", emoji: "🧙" },
  { minLevel: 25, name: "Legend", emoji: "🏆" },
  { minLevel: 30, name: "Mythic", emoji: "🐉" },
];

function xpForLevel(level: number) {
  return Math.floor(100 * Math.pow(1.5, level - 1));
}

function getLevelFromXp(totalXp: number) {
  let level = 1;
  let remaining = totalXp;
  while (remaining >= xpForLevel(level)) {
    remaining -= xpForLevel(level);
    level++;
  }
  return { level, xpIntoLevel: remaining, xpNeeded: xpForLevel(level) };
}

function getRank(level: number) {
  let rank = RANKS[0];
  for (const r of RANKS) {
    if (level >= r.minLevel) rank = r;
  }
  return rank;
}

const GameModeContext = createContext<GameModeContextType | null>(null);

export function GameModeProvider({ children }: { children: ReactNode }) {
  const [gameMode, setGameMode] = useState(false);
  const [xp, setXp] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("fmp_game_mode");
    if (stored === "true") setGameMode(true);
    const storedXp = localStorage.getItem("fmp_xp");
    if (storedXp) setXp(parseInt(storedXp, 10) || 0);
  }, []);

  const toggleGameMode = useCallback(() => {
    setGameMode((prev) => {
      const next = !prev;
      localStorage.setItem("fmp_game_mode", String(next));
      return next;
    });
  }, []);

  const addXp = useCallback((amount: number) => {
    setXp((prev) => {
      const next = prev + amount;
      localStorage.setItem("fmp_xp", String(next));
      return next;
    });
  }, []);

  const triggerConfetti = useCallback(() => {
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 3000);
  }, []);

  const { level, xpIntoLevel, xpNeeded } = getLevelFromXp(xp);
  const rank = getRank(level);

  return (
    <GameModeContext.Provider
      value={{
        gameMode,
        toggleGameMode,
        xp,
        addXp,
        level,
        rank: `${rank.emoji} ${rank.name}`,
        xpToNextLevel: xpNeeded,
        xpProgress: xpNeeded > 0 ? Math.round((xpIntoLevel / xpNeeded) * 100) : 0,
        showConfetti,
        triggerConfetti,
      }}
    >
      {children}
      {showConfetti && <ConfettiOverlay />}
    </GameModeContext.Provider>
  );
}

export function useGameMode() {
  const ctx = useContext(GameModeContext);
  if (!ctx) throw new Error("useGameMode must be used within GameModeProvider");
  return ctx;
}

/* ── Confetti Overlay ── */
function ConfettiOverlay() {
  const colors = ["#6366f1", "#f59e0b", "#10b981", "#ef4444", "#8b5cf6", "#ec4899", "#06b6d4"];
  const particles = Array.from({ length: 60 }, (_, i) => ({
    id: i,
    color: colors[i % colors.length],
    left: Math.random() * 100,
    delay: Math.random() * 0.5,
    size: 6 + Math.random() * 6,
    duration: 1.5 + Math.random() * 1.5,
  }));

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute animate-confetti"
          style={{
            left: `${p.left}%`,
            top: "-10px",
            width: `${p.size}px`,
            height: `${p.size}px`,
            backgroundColor: p.color,
            borderRadius: Math.random() > 0.5 ? "50%" : "2px",
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        />
      ))}
    </div>
  );
}
