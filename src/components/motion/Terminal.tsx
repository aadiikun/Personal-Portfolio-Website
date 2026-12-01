import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/gsap";
import { cn } from "@/lib/utils";

export type TerminalLine = { cmd: string; out: string[] };

// macOS-style terminal that types each command, then prints its output
// (Aceternity "Terminal"). Starts when scrolled into view.
const Terminal = ({ lines, title = "zsh", className }: { lines: TerminalLine[]; title?: string; className?: string }) => {
  const root = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0); // index of the line being typed
  const [typed, setTyped] = useState(""); // characters of the current command
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setStep(lines.length);
      return;
    }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setStarted(true);
        io.disconnect();
      }
    }, { threshold: 0.4 });
    if (root.current) io.observe(root.current);
    return () => io.disconnect();
  }, [lines.length]);

  useEffect(() => {
    if (!started || step >= lines.length) return;
    const cmd = lines[step].cmd;
    if (typed.length < cmd.length) {
      const id = setTimeout(() => setTyped(cmd.slice(0, typed.length + 1)), 38 + Math.random() * 50);
      return () => clearTimeout(id);
    }
    const id = setTimeout(() => {
      setStep((s) => s + 1);
      setTyped("");
    }, 520);
    return () => clearTimeout(id);
  }, [started, step, typed, lines]);

  return (
    <div ref={root} className={cn("overflow-hidden rounded-2xl border border-border bg-[hsl(var(--surface))] shadow-2xl shadow-black/40", className)}>
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-muted-foreground">{title}</span>
      </div>
      <div className="min-h-[19rem] space-y-1 p-5 font-mono text-[13px] leading-relaxed md:p-6">
        {lines.slice(0, step).map((l) => (
          <div key={l.cmd}>
            <p>
              <span className="text-primary">➜</span> <span className="text-foreground/40">~</span> {l.cmd}
            </p>
            {l.out.map((o) => (
              <p key={o} className="text-foreground/60">
                {o}
              </p>
            ))}
          </div>
        ))}
        {step < lines.length && (
          <p>
            <span className="text-primary">➜</span> <span className="text-foreground/40">~</span> {typed}
            <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-foreground/80" />
          </p>
        )}
      </div>
    </div>
  );
};

export default Terminal;
