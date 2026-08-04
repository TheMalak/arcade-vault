"use client";

import React, { createContext, useContext, useState } from "react";
import { User, ScoreEntry } from "../data";

interface AppContextType {
  user: User | null;
  scores: ScoreEntry[];
  login: (name: string) => void;
  logout: () => void;
  saveScore: (game: string, score: number, name: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [scores, setScores] = useState<ScoreEntry[]>([]);

  const login = (name: string) => {
    setUser({ name });
  };

  const logout = () => {
    setUser(null);
  };

  const saveScore = (game: string, score: number, name: string) => {
    const newEntry: ScoreEntry = {
      game,
      score,
      name,
      at: Date.now(),
    };
    setScores((prev) => [newEntry, ...prev]);
  };

  return (
    <AppContext.Provider value={{ user, scores, login, logout, saveScore }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
