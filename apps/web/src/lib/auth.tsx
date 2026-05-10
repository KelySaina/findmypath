"use client";
import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react";
import { api } from "./api";

type User = {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  avatarUrl: string | null;
  profile: {
    currentRole: string;
    targetRole: string;
    experienceLevel: string;
    onboardingCompleted: boolean;
    knownTechnologies: string[];
  } | null;
};

type AuthCtx = {
  user: User | null;
  token: string | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (data: { email: string; password: string; firstName: string; lastName: string }) => Promise<void>;
  logout: () => void;
  refresh: () => Promise<void>;
};

const AuthContext = createContext<AuthCtx | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchUser = useCallback(async (accessToken: string) => {
    try {
      const res: any = await api.getMe(accessToken);
      setUser(res.data || res);
      setToken(accessToken);
    } catch {
      // Token expired — try refresh
      const refreshToken = localStorage.getItem("refreshToken");
      if (refreshToken) {
        try {
          const refreshRes: any = await api.refresh(refreshToken);
          const tokens = refreshRes.data || refreshRes;
          localStorage.setItem("accessToken", tokens.accessToken);
          localStorage.setItem("refreshToken", tokens.refreshToken);
          setToken(tokens.accessToken);
          const userRes: any = await api.getMe(tokens.accessToken);
          setUser(userRes.data || userRes);
        } catch {
          localStorage.removeItem("accessToken");
          localStorage.removeItem("refreshToken");
          setUser(null);
          setToken(null);
        }
      } else {
        localStorage.removeItem("accessToken");
        setUser(null);
        setToken(null);
      }
    }
  }, []);

  useEffect(() => {
    const stored = localStorage.getItem("accessToken");
    if (stored) {
      fetchUser(stored).finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [fetchUser]);

  const login = async (email: string, password: string) => {
    const res: any = await api.login({ email, password });
    const data = res.data || res;
    localStorage.setItem("accessToken", data.accessToken);
    localStorage.setItem("refreshToken", data.refreshToken);
    setToken(data.accessToken);
    const userRes: any = await api.getMe(data.accessToken);
    setUser(userRes.data || userRes);
  };

  const register = async (data: { email: string; password: string; firstName: string; lastName: string }) => {
    const res: any = await api.register(data);
    const d = res.data || res;
    localStorage.setItem("accessToken", d.accessToken);
    localStorage.setItem("refreshToken", d.refreshToken);
    setToken(d.accessToken);
    const userRes: any = await api.getMe(d.accessToken);
    setUser(userRes.data || userRes);
  };

  const logout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    setUser(null);
    setToken(null);
    window.location.href = "/";
  };

  const refreshFn = async () => {
    const t = localStorage.getItem("accessToken");
    if (t) await fetchUser(t);
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout, refresh: refreshFn }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
