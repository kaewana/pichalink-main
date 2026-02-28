"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

interface User {
  name: string;
  email: string;
  password?: string; // stored in localStorage (plaintext for demo only)
  role?: "customer" | "provider";
  providerType?: "Photographer" | "Videographer" | "Video Editor";
  location?: string;
  avatarUrl?: string;
  description?: string;
}

interface AuthContextType {
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
  updateUser: (data: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const stored = localStorage.getItem("pichalink_user");
      if (stored) {
        return JSON.parse(stored) as User;
      }
    } catch {
      // ignore
    }
    return null;
  });

  // persist to localStorage whenever user changes

  useEffect(() => {
    if (user) {
      localStorage.setItem("pichalink_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("pichalink_user");
    }
  }, [user]);

  const login = (u: User) => setUser(u);
  const logout = () => setUser(null);
  const updateUser = (data: Partial<User>) => {
    setUser((prev) => {
      if (!prev) return null;
      return { ...prev, ...data };
    });
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
}
