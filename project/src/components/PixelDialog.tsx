import { useEffect, type ReactNode } from "react";

export function PixelDialog({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "color-mix(in oklab, var(--color-ink) 70%, transparent)" }}
      onClick={onClose}
    >
      <div
        className="pixel-panel-lg relative w-full max-w-2xl max-h-[85vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="flex items-center justify-between border-b-[3px] px-4 py-3"
          style={{ background: "var(--color-primary)", color: "var(--color-primary-foreground)", borderColor: "var(--color-ink)" }}
        >
          <h3 className="text-sm" style={{ fontFamily: "var(--font-display)" }}>
            ◆ {title}
          </h3>
          <button
            onClick={onClose}
            aria-label="close"
            className="border-[3px] border-[var(--color-ink)] px-2 py-0.5 text-xs leading-none hover:bg-[var(--color-accent)]"
            style={{ fontFamily: "var(--font-display)", background: "var(--color-surface)", color: "var(--color-ink)" }}
          >
            ✕
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}
