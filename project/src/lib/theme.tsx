import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type Mode = "dream" | "void";
type Ctx = { mode: Mode; setMode: (m: Mode) => void; toggle: () => void };

const ThemeCtx = createContext<Ctx | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<Mode>("dream");

  useEffect(() => {
    const saved = typeof window !== "undefined" ? localStorage.getItem("samruddi-mode") : null;
    if (saved === "void" || saved === "dream") setModeState(saved);
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.classList.toggle("void", mode === "void");
    try { localStorage.setItem("samruddi-mode", mode); } catch {}
  }, [mode]);

  const setMode = (m: Mode) => setModeState(m);
  const toggle = () => setModeState((m) => (m === "dream" ? "void" : "dream"));

  return <ThemeCtx.Provider value={{ mode, setMode, toggle }}>{children}</ThemeCtx.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeCtx);
  if (!ctx) throw new Error("useTheme outside ThemeProvider");
  return ctx;
}
