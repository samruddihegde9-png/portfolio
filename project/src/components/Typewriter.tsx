import { useEffect, useState } from "react";

export function Typewriter({ text, speed = 30, className }: { text: string; speed?: number; className?: string }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    setI(0);
    const id = setInterval(() => {
      setI((v) => {
        if (v >= text.length) { clearInterval(id); return v; }
        return v + 1;
      });
    }, speed);
    return () => clearInterval(id);
  }, [text, speed]);
  return (
    <span className={className}>
      {text.slice(0, i)}
      <span className="blink">▌</span>
    </span>
  );
}
