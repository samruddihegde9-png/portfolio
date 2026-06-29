import { useEffect, useRef, useState, useCallback } from "react";
import { useTheme } from "@/lib/theme";
import { PixelDialog } from "./PixelDialog";
import roomDream from "@/assets/room-dream.asset.json";
import roomVoid from "@/assets/room-void.asset.json";
import catSprite from "@/assets/cat-sprite.png";

// Dream sprites
import dreamIdle from "@/assets/dream-avatar-idle.png.asset.json";
import dreamRun from "@/assets/dream-avatar-run.png.asset.json";
import dreamSit from "@/assets/dream-avatar-sit.png.asset.json";
import dreamHappy from "@/assets/dream-avatar-happy.png.asset.json";
import dreamCoffee from "@/assets/dream-avatar-coffee.png.asset.json";
import dreamStand from "@/assets/dream-avatar.png.asset.json";

// Void sprites
import voidWalk from "@/assets/void-avatar-walk.png.asset.json";
import voidSit from "@/assets/void-avatar-sit.png.asset.json";
import voidThink from "@/assets/void-avatar-think.png.asset.json";

// ---------- World ----------

type Interactable = {
  id: string;
  label: string;
  title: string;
  x: number; y: number; // standing spot
  tease: string;
  sit?: boolean;
  body: React.ReactNode;
};

const interactables: Interactable[] = [
  {
    id: "laptop",
    label: "laptop",
    title: "laptop :: projects.exe",
    x: 18, y: 70,
    sit: true,
    tease: "[E] sit & open projects",
    body: (
      <div className="grid gap-3 sm:grid-cols-2">
        {[
          {
            name: "facial-auth-system",
            tag: "CV · auth",
            desc: "Real-time facial authentication using OpenCV, DeepFace & FaceNet — multi-frame verification + confidence thresholding for smart access control. @ Aansh Group.",
            link: "#",
          },
          {
            name: "3gpp-spec-diff",
            tag: "NLP · RAG",
            desc: "Semantic comparison of 3GPP telecom releases using Sentence Transformers + cosine similarity. PDF parsing pipeline + LLM-based conversational querying. @ Sasken.",
            link: "https://github.com/samruddihegde9-png/3gpp",
          },
          {
            name: "ai-vision-for-blind",
            tag: "CV · a11y",
            desc: "Assistive vision system: real-time object detection, scene understanding & voice-guided feedback for visually impaired users.",
            link: "https://github.com/samruddihegde9-png/vision-system",
          },
          {
            name: "ai-resume-analyzer",
            tag: "NLP · web",
            desc: "ATS-compatibility scorer with transformer embeddings, qualification gap analysis. Streamlit + FastAPI + Hugging Face Spaces.",
            link: "https://github.com/samruddihegde9-png/resume_analyzer",
          },
          {
            name: "finance-fraud-detection",
            tag: "ML · dash",
            desc: "Random Forest fraud classifier on transaction data with feature engineering + a Streamlit monitoring dashboard.",
            link: "https://github.com/samruddihegde9-png/ai-finance-fraud-detection",
          },
          {
            name: "cancer-type-predictor",
            tag: "bio · ML",
            desc: "Multi-class cancer classifier on RNA-Seq gene expression — 100% accuracy across 5 cancer types, with biomarker importance analysis.",
            link: "https://github.com/samruddihegde9-png/cancer_prediction",
          },
        ].map((p) => (
          <a key={p.name} href={p.link} target="_blank" rel="noreferrer" className="pixel-panel block p-3 hover:-translate-y-0.5 transition-transform">
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-xs" style={{ fontFamily: "var(--font-display)" }}>{p.name}</h4>
              <span className="text-[10px] px-2 py-0.5 border-2 border-[var(--color-ink)]" style={{ background: "var(--color-accent)", color: "var(--color-accent-foreground)" }}>{p.tag}</span>
            </div>
            <p className="mt-2 text-sm">{p.desc}</p>
          </a>
        ))}
      </div>
    ),
  },
  {
    id: "books",
    label: "books",
    title: "shelf :: skills.lib",
    x: 38, y: 78,
    tease: "[E] read the skill library",
    body: (
      <div className="grid grid-cols-2 gap-3 text-sm" style={{ fontFamily: "var(--font-pixel)" }}>
        {[
          ["PYTHON", 92],
          ["MACHINE LEARNING", 88],
          ["GEN AI / LLMs", 86],
          ["NLP / TRANSFORMERS", 85],
          ["COMPUTER VISION", 82],
          ["SCIKIT-LEARN", 88],
          ["RAG / EMBEDDINGS", 84],
          ["STREAMLIT", 88],
          ["SQL / MYSQL", 80],
          ["POWER BI / TABLEAU", 78],
          ["AWS / GCP", 72],
          ["GIT / GITHUB", 86],
        ].map(([name, val]) => (
          <div key={name as string} className="pixel-panel p-2">
            <div className="flex justify-between text-xs">
              <span>{name}</span><span>{val}</span>
            </div>
            <div className="mt-1 h-2 border-[2px] border-[var(--color-ink)]" style={{ background: "var(--color-surface-2)" }}>
              <div className="h-full" style={{ width: `${val}%`, background: "var(--color-primary)" }} />
            </div>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "drawer",
    label: "desk drawer",
    title: "drawer :: contact.txt",
    x: 70, y: 72,
    tease: "[E] open the desk drawer",
    body: (
      <div className="space-y-4">
        <p className="text-sm">a little folded note tucked in the drawer:</p>
        <div className="pixel-panel p-4" style={{ background: "var(--color-ink)", color: "var(--color-primary)" }}>
          <p className="font-mono text-base">{"> open channel"}</p>
          <ul className="mt-2 space-y-1 text-base">
            <li>✉ <a className="underline decoration-dotted" href="mailto:samruddihegde9@gmail.com">samruddihegde9@gmail.com</a></li>
            <li>☏ <a className="underline decoration-dotted" href="tel:+917019748615">+91 70197 48615</a></li>
            <li>⌥ <a className="underline decoration-dotted" target="_blank" rel="noreferrer" href="https://github.com/samruddihegde9-png">github.com/samruddihegde9-png</a></li>
            <li>in <a className="underline decoration-dotted" target="_blank" rel="noreferrer" href="https://www.linkedin.com/in/samruddi-hegde/">linkedin.com/in/samruddi-hegde</a></li>
            <li>⌖ Bangalore · Udupi, Karnataka</li>
          </ul>
        </div>
        <form
          onSubmit={(e) => { e.preventDefault(); alert("transmission received ♥"); }}
          className="pixel-panel space-y-3 p-3"
        >
          <p className="text-xs" style={{ fontFamily: "var(--font-display)", color: "var(--color-primary)" }}>▸ send a letter</p>
          <input required placeholder="your handle" className="w-full pixel-panel px-3 py-2 bg-[var(--color-surface)]" />
          <input required type="email" placeholder="reply address" className="w-full pixel-panel px-3 py-2 bg-[var(--color-surface)]" />
          <textarea required rows={3} placeholder="your message..." className="w-full pixel-panel px-3 py-2 bg-[var(--color-surface)]" />
          <button type="submit" className="pixel-btn w-full">▶ TRANSMIT</button>
        </form>
      </div>
    ),
  },
  {
    id: "rug",
    label: "rug",
    title: "rug :: now_playing",
    x: 28, y: 84,
    tease: "[E] what i'm into right now",
    body: (
      <div className="space-y-3 text-base">
        <p className="text-xs" style={{ fontFamily: "var(--font-display)", color: "var(--color-primary)" }}>♪ currently</p>
        <ul className="space-y-2">
          <li>→ wrapping up B.E. in CSE (Data Science) @ SJBIT — grad June 2026</li>
          <li>→ shipping a facial-auth system w/ DeepFace + FaceNet </li>
          <li>→ pushing on RAG + semantic search over PDF specs</li>
          <li>→ studying for AWS + leveling up on ML</li>
        </ul>
      </div>
    ),
  },
  {
    id: "stickies",
    label: "sticky notes",
    title: "wall :: principles",
    x: 88, y: 55,
    tease: "[E] read the rules i build by",
    body: (
      <div className="grid grid-cols-2 gap-3">
        {[
          { t: "FOCUS", d: "depth > breadth. one quest at a time.", c: "var(--color-pink)" },
          { t: "BUILD", d: "ship the rough draft. iterate in public.", c: "var(--color-purple)" },
          { t: "REPEAT", d: "compound small bets daily.", c: "var(--color-accent)" },
          { t: "♥", d: "make things people actually want to use.", c: "var(--color-pink)" },
        ].map((s) => (
          <div key={s.t} className="pixel-panel p-3" style={{ background: s.c, color: "var(--color-ink)" }}>
            <div className="text-sm" style={{ fontFamily: "var(--font-display)" }}>{s.t}</div>
            <p className="mt-1 text-xs">{s.d}</p>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "window",
    label: "window",
    title: "window :: about.exe",
    x: 48, y: 50,
    tease: "[E] gaze out the window",
    body: (
      <div className="space-y-3 font-mono text-base leading-relaxed">
        <p><span style={{ color: "var(--color-primary)" }}>{">"} whoami</span></p>
        <p>hi, i'm <b>samruddi hegde</b> — a CSE (Data Science) final-year student building at the seam of ML, GenAI & data.</p>
        <p><span style={{ color: "var(--color-primary)" }}>{">"} stack</span></p>
        <p>python · scikit-learn · transformers · opencv · streamlit · sql · aws.</p>
        <p><span style={{ color: "var(--color-primary)" }}>{">"} mission</span></p>
        <p>turn messy data + half-formed ideas into AI products people can actually use.</p>
        <p><span style={{ color: "var(--color-primary)" }}>{">"} fuel</span></p>
        <p>curiosity, late nights, chai, and shipping things in public.</p>
      </div>
    ),
  },
];

const catLines = [
  "mrrp.",
  "you smell like deploy logs.",
  "*blinks slowly* trust granted.",
  "feed me. or don't. i'll cope.",
  "i was a kernel panic in a past life.",
  "nap > standup.",
];
const playerLines = [
  "hi! i'm samruddi ✦ welcome to my room",
  "click the floor or use WASD to walk me around",
  "press [E] near a thing to interact",
  "laptop → my projects (ML, CV, GenAI)",
  "books → skills i've leveled up",
  "desk drawer → ways to reach me ✉",
  "rug → what i'm currently up to",
  "window → a little about me",
  "sticky notes → rules i build by",
  "B.E. CSE (Data Science) · SJBIT · grad 2026",
  "currently building projects",
  "i love turning messy data into something useful",
  "fav stack: python + transformers + streamlit",
  "say hi — samruddihegde9@gmail.com ♥",
];

const NEAR = 14;
const dist = (ax: number, ay: number, bx: number, by: number) => Math.hypot(ax - bx, ay - by);

export function RoomScene() {
  const { mode } = useTheme();
  const isVoid = mode === "void";

  const stageRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 30, y: 82 });
  const [target, setTarget] = useState({ x: 30, y: 82 });
  const [facing, setFacing] = useState<1 | -1>(1);
  const [moving, setMoving] = useState(false);
  const [sitting, setSitting] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);
  const [idleTick, setIdleTick] = useState(0); // for occasional happy/coffee swap
  const keys = useRef<Record<string, boolean>>({});

  const [cat, setCat] = useState({ x: 75, y: 88, tx: 75, ty: 88, face: -1 as 1 | -1 });
  const [catBubble, setCatBubble] = useState<string | null>(null);
  const [playerBubble, setPlayerBubble] = useState<string | null>(playerLines[0]);

  const onStageClick = (e: React.MouseEvent) => {
    if (!stageRef.current) return;
    const r = stageRef.current.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    setTarget({ x: Math.max(4, Math.min(96, x)), y: Math.max(40, Math.min(92, y)) });
    setSitting(false);
  };

  const tryInteract = useCallback(() => {
    const near = interactables
      .map((i) => ({ i, d: dist(pos.x, pos.y, i.x, i.y) }))
      .sort((a, b) => a.d - b.d)[0];
    if (near && near.d < NEAR) {
      if (near.i.sit) setSitting(true);
      setOpenId(near.i.id);
    }
  }, [pos]);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if (["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright","e"," "].includes(k)) {
        keys.current[k] = true;
        if (k !== "e" && k !== " ") setSitting(false);
        if (k === "e" || k === " ") tryInteract();
      }
    };
    const up = (e: KeyboardEvent) => { keys.current[e.key.toLowerCase()] = false; };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, [tryInteract]);

  // Movement
  useEffect(() => {
    let raf = 0;
    const step = () => {
      setPos((p) => {
        let { x, y } = p;
        let tx = target.x, ty = target.y;
        const k = keys.current;
        const left = k["a"] || k["arrowleft"];
        const right = k["d"] || k["arrowright"];
        const upK = k["w"] || k["arrowup"];
        const downK = k["s"] || k["arrowdown"];
        if (left || right || upK || downK) {
          tx = x + (right ? 1.2 : 0) - (left ? 1.2 : 0);
          ty = y + (downK ? 1.2 : 0) - (upK ? 1.2 : 0);
          tx = Math.max(4, Math.min(96, tx));
          ty = Math.max(40, Math.min(92, ty));
          setTarget({ x: tx, y: ty });
        }
        const dx = tx - x, dy = ty - y;
        const d = Math.hypot(dx, dy);
        if (d < 0.4) { setMoving(false); return p; }
        setMoving(true);
        const speed = 0.55;
        const nx = x + (dx / d) * Math.min(speed, d);
        const ny = y + (dy / d) * Math.min(speed, d);
        if (Math.abs(dx) > 0.1) setFacing(dx > 0 ? 1 : -1);
        return { x: nx, y: ny };
      });
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target]);

  // Cat wander
  useEffect(() => {
    const pickNew = () => setCat((c) => ({ ...c, tx: 8 + Math.random() * 88, ty: 75 + Math.random() * 17 }));
    const t = setInterval(pickNew, 4000);
    let raf = 0;
    const step = () => {
      setCat((c) => {
        const dx = c.tx - c.x, dy = c.ty - c.y;
        const d = Math.hypot(dx, dy);
        if (d < 0.3) return c;
        const sp = 0.18;
        return {
          ...c,
          x: c.x + (dx / d) * Math.min(sp, d),
          y: c.y + (dy / d) * Math.min(sp, d),
          face: dx >= 0 ? 1 : -1,
        };
      });
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => { clearInterval(t); cancelAnimationFrame(raf); };
  }, []);

  // Cat bubbles
  useEffect(() => {
    const t = setInterval(() => {
      const line = catLines[Math.floor(Math.random() * catLines.length)];
      setCatBubble(line);
      setTimeout(() => setCatBubble(null), 2800);
    }, 6500);
    return () => clearInterval(t);
  }, []);

  // Player ambient bubbles + idle pose tick
  useEffect(() => {
    let i = 0;
    const t = setInterval(() => {
      if (openId) return;
      i = (i + 1) % playerLines.length;
      setPlayerBubble(playerLines[i]);
      setIdleTick((v) => v + 1);
    }, 7000);
    return () => clearInterval(t);
  }, [openId]);

  const nearest = interactables
    .map((i) => ({ i, d: dist(pos.x, pos.y, i.x, i.y) }))
    .sort((a, b) => a.d - b.d)[0];
  const promptItem = nearest && nearest.d < NEAR ? nearest.i : null;
  const active = interactables.find((i) => i.id === openId) ?? null;

  // Choose sprite based on state
  let spriteUrl: string;
  if (isVoid) {
    if (sitting) spriteUrl = voidSit.url;
    else if (moving) spriteUrl = voidWalk.url;
    else if (promptItem) spriteUrl = voidThink.url;
    else spriteUrl = voidWalk.url; // void idle fallback
  } else {
    if (sitting) spriteUrl = dreamSit.url;
    else if (moving) spriteUrl = dreamRun.url;
    else if (promptItem) spriteUrl = dreamHappy.url;
    else if (idleTick % 3 === 0) spriteUrl = dreamCoffee.url;
    else if (idleTick % 3 === 1) spriteUrl = dreamIdle.url;
    else spriteUrl = dreamStand.url;
  }

  return (
    <div className="pixel-panel-lg relative w-full overflow-hidden select-none">
      <div
        ref={stageRef}
        onClick={onStageClick}
        className="relative w-full cursor-crosshair"
        style={{ aspectRatio: "3 / 2" }}
      >
        <img
          src={isVoid ? roomVoid.url : roomDream.url}
          alt="interactive pixel room"
          className="absolute inset-0 h-full w-full object-cover"
          style={{ imageRendering: "pixelated" }}
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: "repeating-linear-gradient(0deg, transparent 0 3px, rgba(0,0,0,0.08) 3px 4px)",
            mixBlendMode: "overlay",
          }}
        />

        {/* Hotspot markers */}
        {interactables.map((h) => {
          const isNear = promptItem?.id === h.id;
          return (
            <button
              key={h.id}
              onClick={(e) => {
                e.stopPropagation();
                setTarget({ x: h.x, y: h.y });
                setTimeout(() => {
                  if (h.sit) setSitting(true);
                  setOpenId(h.id);
                }, 350);
              }}
              className="absolute -translate-x-1/2 -translate-y-1/2 group"
              style={{ left: `${h.x}%`, top: `${h.y}%` }}
              aria-label={`open ${h.label}`}
            >
              <div
                className="float-y group-hover:scale-125 transition-transform"
                style={{
                  width: 16, height: 16,
                  background: isNear ? "var(--color-primary)" : "transparent",
                  border: "3px solid var(--color-primary)",
                  transform: "rotate(45deg)",
                  boxShadow: isNear ? "0 0 18px var(--color-glow)" : "none",
                  opacity: isNear ? 1 : 0.65,
                }}
              />
            </button>
          );
        })}

        {/* Cat */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setCatBubble(catLines[Math.floor(Math.random() * catLines.length)]);
            setTimeout(() => setCatBubble(null), 2500);
          }}
          className="absolute z-20 -translate-x-1/2 -translate-y-full"
          style={{ left: `${cat.x}%`, top: `${cat.y}%` }}
          aria-label="pet the cat"
        >
          {catBubble && <SpeechBubble side="right">{catBubble}</SpeechBubble>}
          <img
            src={catSprite}
            alt="cat"
            className="h-[64px] w-auto drop-shadow-[0_4px_0_rgba(0,0,0,0.35)]"
            style={{
              imageRendering: "pixelated",
              transform: `scaleX(${cat.face})`,
              animation: "float-y 2.4s ease-in-out infinite",
            }}
          />
        </button>

        {/* Girl avatar */}
        <div
          className="absolute z-30 -translate-x-1/2 -translate-y-full pointer-events-none"
          style={{
            left: `${pos.x}%`,
            top: `${pos.y}%`,
            transition: "left 80ms linear, top 80ms linear",
          }}
        >
          {(playerBubble || promptItem) && (
            <SpeechBubble side={facing === 1 ? "right" : "left"}>
              {promptItem ? `▶ ${promptItem.tease}` : playerBubble}
            </SpeechBubble>
          )}
          <div
            style={{
              transform: `scaleX(${facing}) ${sitting ? "translateY(10px)" : ""}`,
              animation: moving && !sitting ? "walk-bob 0.32s steps(2) infinite" : "none",
              transformOrigin: "bottom center",
            }}
          >
            <img
              src={spriteUrl}
              alt="samruddi avatar"
              className="h-[170px] w-auto drop-shadow-[0_6px_0_rgba(0,0,0,0.45)]"
              style={{ imageRendering: "auto" }}
            />
          </div>
          <div
            className="mx-auto -mt-2 h-2 w-20 rounded-full"
            style={{ background: "rgba(0,0,0,0.35)", filter: "blur(2px)" }}
          />
        </div>

        {/* Interact prompt */}
        {promptItem && (
          <div
            className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1.5 text-[10px] flicker"
            style={{
              fontFamily: "var(--font-display)",
              background: "var(--color-primary)",
              color: "var(--color-primary-foreground)",
              border: "3px solid var(--color-ink)",
            }}
          >
            ▸ PRESS [E] TO {promptItem.sit ? "SIT & USE" : "INTERACT"}
          </div>
        )}

        <div
          className="pointer-events-none absolute top-2 left-2 px-2 py-1 text-[9px]"
          style={{
            fontFamily: "var(--font-display)",
            background: "var(--color-ink)",
            color: "var(--color-primary)",
            border: "2px solid var(--color-primary)",
          }}
        >
          ◇ WASD / CLICK · [E] TALK
        </div>

        {sitting && (
          <div
            className="pointer-events-none absolute top-2 right-2 px-2 py-1 text-[9px]"
            style={{
              fontFamily: "var(--font-display)",
              background: "var(--color-accent)",
              color: "var(--color-accent-foreground)",
              border: "2px solid var(--color-ink)",
            }}
          >
            ☾ SITTING · +5 FOCUS
          </div>
        )}
      </div>

      <PixelDialog open={!!active} onClose={() => setOpenId(null)} title={active?.title ?? ""}>
        {active?.body}
      </PixelDialog>

      <style>{`
        @keyframes walk-bob {
          0% { transform: translateY(0) scaleX(var(--fx,1)); }
          50% { transform: translateY(-3px) scaleX(var(--fx,1)); }
          100% { transform: translateY(0) scaleX(var(--fx,1)); }
        }
      `}</style>
    </div>
  );
}

function SpeechBubble({ children, side = "right" }: { children: React.ReactNode; side?: "left" | "right" }) {
  return (
    <div
      className="absolute -top-2 -translate-y-full whitespace-pre max-w-[220px]"
      style={{
        [side === "right" ? "left" : "right"]: "50%",
        fontFamily: "var(--font-pixel)",
      }}
    >
      <div
        className="px-2.5 py-1.5 text-[11px] leading-tight"
        style={{
          background: "var(--color-panel)",
          color: "var(--color-panel-foreground)",
          border: "3px solid var(--color-ink)",
          boxShadow: "3px 3px 0 var(--color-ink)",
        }}
      >
        {children}
      </div>
      <div
        style={{
          marginLeft: side === "right" ? 10 : "auto",
          marginRight: side === "left" ? 10 : 0,
          width: 0,
          borderLeft: "6px solid transparent",
          borderRight: "6px solid transparent",
          borderTop: "8px solid var(--color-ink)",
        }}
      />
    </div>
  );
}
