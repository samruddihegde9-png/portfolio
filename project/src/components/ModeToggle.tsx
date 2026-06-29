import { useTheme } from "@/lib/theme";

export function ModeToggle() {
  const { mode, toggle } = useTheme();
  const isVoid = mode === "void";
  return (
    <button
      onClick={toggle}
      aria-label={`Switch to ${isVoid ? "dream" : "void"} mode`}
      className="pixel-panel flex items-center gap-2 px-3 py-2 text-xs"
      style={{ fontFamily: "var(--font-display)" }}
    >
      <span className={isVoid ? "opacity-40" : ""}>☀ DREAM</span>
      <span
        className="relative inline-block h-5 w-10 border-[3px] border-[var(--color-ink)]"
        style={{ background: "var(--color-surface-2)" }}
      >
        <span
          className="absolute top-0 h-full w-1/2 transition-transform duration-150"
          style={{
            background: "var(--color-primary)",
            transform: isVoid ? "translateX(100%)" : "translateX(0)",
          }}
        />
      </span>
      <span className={isVoid ? "" : "opacity-40"}>VOID ☾</span>
    </button>
  );
}
