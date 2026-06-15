"use client";

import { createContext, useContext, useEffect, useState } from "react";
import {
  mockLogin,
  mockLogout,
  mockRegister,
  type AppUser,
} from "@/lib/firebase";

interface AuthContextValue {
  user: AppUser | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (
    email: string,
    password: string,
    displayName: string,
  ) => Promise<void>;
  logout: () => Promise<void>;
}

const STORAGE_KEY = "schoolplus.user";

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  // Default state: user = null (guests have full access to the app).
  const [user, setUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(false);

  // Restore a previously "signed in" mock user from localStorage.
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (stored) setUser(JSON.parse(stored) as AppUser);
    } catch {
      // ignore malformed storage
    }
  }, []);

  function persist(next: AppUser | null) {
    setUser(next);
    try {
      if (next) localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      else localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore storage failures
    }
  }

  async function login(email: string, _password: string) {
    setLoading(true);
    try {
      const next = await mockLogin(email);
      persist(next);
    } finally {
      setLoading(false);
    }
  }

  async function register(email: string, _password: string, displayName: string) {
    setLoading(true);
    try {
      const next = await mockRegister(email, displayName);
      persist(next);
    } finally {
      setLoading(false);
    }
  }

  async function logout() {
    setLoading(true);
    try {
      await mockLogout();
      persist(null);
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
}
