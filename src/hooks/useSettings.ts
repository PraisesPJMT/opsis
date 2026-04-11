import { useState, useEffect, useCallback } from "react";
import type { Settings } from "../types";
import { loadSettings, saveSettings } from "../utils/defaults";

const useSettings = () => {
  const [settings, setSettings] = useState<Settings>(loadSettings);

  const update = useCallback((patch: Partial<Settings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...patch };
      saveSettings(next);
      return next;
    });
  }, []);

  // Apply theme class to <html>
  useEffect(() => {
    const root = document.documentElement;
    const { theme } = settings;
    if (theme === "dark") {
      root.classList.add("dark");
    } else if (theme === "light") {
      root.classList.remove("dark");
    } else {
      const mq = window.matchMedia("(prefers-color-scheme: dark)");
      root.classList.toggle("dark", mq.matches);
      const handler = (e: MediaQueryListEvent) =>
        root.classList.toggle("dark", e.matches);
      mq.addEventListener("change", handler);
      return () => mq.removeEventListener("change", handler);
    }
  }, [settings.theme]);

  // Apply accent CSS variables
  useEffect(() => {
    const accentMap: Record<string, [string, string, string]> = {
      indigo: ["#6366f1", "#818cf8", "#4338ca"],
      violet: ["#8b5cf6", "#a78bfa", "#6d28d9"],
      rose: ["#f43f5e", "#fb7185", "#be123c"],
      orange: ["#f97316", "#fb923c", "#c2410c"],
      amber: ["#f59e0b", "#fbbf24", "#b45309"],
      emerald: ["#10b981", "#34d399", "#047857"],
      teal: ["#14b8a6", "#2dd4bf", "#0f766e"],
      sky: ["#0ea5e9", "#38bdf8", "#0369a1"],
      pink: ["#ec4899", "#f472b6", "#be185d"],
      slate: ["#64748b", "#94a3b8", "#334155"],
    };
    const [base, light, dark] = accentMap[settings.accent] ?? accentMap.indigo;
    const root = document.documentElement;
    root.style.setProperty("--accent", base);
    root.style.setProperty("--accent-light", light);
    root.style.setProperty("--accent-dark", dark);
  }, [settings.accent]);

  return { settings, update };
};

export { useSettings };
