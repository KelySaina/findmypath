"use client";
import { AuthProvider } from "@/lib/auth";
import { GameModeProvider, useGameMode } from "@/lib/game-mode";
import { Navbar } from "@/components/Navbar";
import { ToastProvider } from "@/components/Toast";
import type { ReactNode } from "react";

function InnerProviders({ children }: { children: ReactNode }) {
  const { gameMode } = useGameMode();
  return (
    <div className={gameMode ? "game-mode" : ""}>
      <Navbar />
      {children}
    </div>
  );
}

export function Providers({ children }: { children: ReactNode }) {
  return (
    <AuthProvider>
      <ToastProvider>
        <GameModeProvider>
          <InnerProviders>{children}</InnerProviders>
        </GameModeProvider>
      </ToastProvider>
    </AuthProvider>
  );
}
