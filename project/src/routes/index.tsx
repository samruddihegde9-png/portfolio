import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ModeToggle } from "@/components/ModeToggle";
import { RoomScene } from "@/components/RoomScene";

import { Typewriter } from "@/components/Typewriter";
import { useTheme } from "@/lib/theme";


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "samruddi.exe — interactive pixel portfolio" },
      { name: "description", content: "Choose your reality. Dream mode or void mode. Click objects in the room to explore projects, skills, and contact." },
    ],
  }),
  component: Index,
});

function Sparkles() {
  const [stars, setStars] = useState<{ x: number; y: number; d: number; s: number }[]>([]);
  useEffect(() => {
    setStars(
      Array.from({ length: 40 }).map(() => ({
        x: Math.random() * 100,
        y: Math.random() * 100,
        d: 2 + Math.random() * 4,
        s: 1 + Math.random() * 2,
      }))
    );
  }, []);
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {stars.map((s, i) => (
        <span
          key={i}
          className="absolute blink"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.s,
            height: s.s,
            background: "var(--color-primary)",
            animationDuration: `${s.d}s`,
            boxShadow: "0 0 6px var(--color-glow)",
          }}
        />
      ))}
    </div>
  );
}

function HUDStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="pixel-panel px-3 py-2">
      <div className="text-[9px] opacity-70" style={{ fontFamily: "var(--font-display)" }}>{label}</div>
      <div className="text-base" style={{ fontFamily: "var(--font-pixel)" }}>{value}</div>
    </div>
  );
}

function NavBar() {
  return (
    <nav className="pixel-panel-lg sticky top-3 z-40 mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
      <a href="#home" className="text-sm" style={{ fontFamily: "var(--font-display)", color: "var(--color-primary)" }}>
        ♥ SAMRUDDI.EXE
      </a>
      <ModeToggle />
    </nav>
  );
}

function Index() {
  const { mode } = useTheme();
  return (
    <div className="relative min-h-screen">
      {/* starfield background */}
      <div className="pointer-events-none fixed inset-0 -z-10 starfield opacity-40" />
      <Sparkles />

      <NavBar />

      {/* HERO */}
      <section id="home" className="relative mx-auto max-w-6xl px-4 pb-10 pt-8">
        <div>
          <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <p className="text-xs" style={{ fontFamily: "var(--font-display)", color: "var(--color-primary)" }}>
                v1.0.0 · {mode === "dream" ? "DREAM MODE" : "VOID MODE"} ACTIVE
              </p>
              <h1 className="mt-3 text-glow leading-none" style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 7vw, 4.5rem)" }}>
                SAMRUDDI<span style={{ color: "var(--color-primary)" }}>.EXE</span>
              </h1>
              <p className="mt-3 text-lg" style={{ fontFamily: "var(--font-pixel)" }}>
                DATA · AI · CODE · IMPACT
              </p>
              <div className="mt-4 pixel-panel inline-block px-4 py-3" style={{ background: "var(--color-ink)", color: "var(--color-primary)" }}>
                <Typewriter
                  text={mode === "dream" ? "> hello there! welcome to samruddi.exe" : "> system online. welcome to the void."}
                  speed={45}
                  className="font-mono text-base"
                />
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <HUDStat label="QUESTS" value="42" />
              <HUDStat label="SHIPPED" value="17" />
              <HUDStat label="COFFEE" value="∞" />
            </div>
          </div>

          <p className="mt-6 max-w-2xl text-base">
            welcome to my interactive desk. <b>walk around with WASD or click the floor</b>,
            press <b>[E]</b> near an object to talk to it, pet the cat, and find the chair to sit & code.
          </p>

          <div className="mt-6">
            <RoomScene />
          </div>
        </div>
      </section>


      {/* footer */}
      <footer className="mx-auto max-w-6xl px-4 pb-10 pt-6 text-center">
        <div className="pixel-panel inline-block px-4 py-2 text-[10px]" style={{ fontFamily: "var(--font-display)" }}>
          ♥ MADE WITH PIXELS, COFFEE & CODE · © 2026 SAMRUDDI
        </div>
      </footer>
    </div>
  );
}

