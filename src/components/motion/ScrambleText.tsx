import { useCallback, useEffect, useRef, type ElementType } from "react";
import { prefersReducedMotion } from "@/lib/gsap";
import { cn } from "@/lib/utils";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&/<>*+=";

type Props = {
  text: string;
  as?: ElementType;
  className?: string;
  /** "view": decode when scrolled into view. "mount": decode immediately. */
  trigger?: "view" | "mount";
  /** Re-scramble when the pointer enters the element (or its closest `.group`). */
  replayOnHover?: boolean;
  /** Seconds per character as the decode sweeps left to right. */
  speed?: number;
  delay?: number;
};

// Encrypted-text decode (Aceternity "Encrypted Text" / Animata "Gibberish"):
// characters resolve left to right out of random glyphs. Spaces and
// punctuation are kept so the line never jumps in width.
const ScrambleText = ({ text, as: Tag = "span", className, trigger = "view", replayOnHover = false, speed = 0.035, delay = 0 }: Props) => {
  const ref = useRef<HTMLElement>(null);
  const raf = useRef(0);

  const run = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    cancelAnimationFrame(raf.current);
    const start = performance.now() + delay * 1000;
    const total = text.length * speed * 1000 + 250;

    const frame = (now: number) => {
      const t = Math.max(0, now - start);
      const revealed = Math.floor((t / total) * text.length * 1.1);
      let out = "";
      for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        if (i < revealed || !/[A-Za-z0-9]/.test(ch)) out += ch;
        else out += GLYPHS[(Math.random() * GLYPHS.length) | 0];
      }
      el.textContent = out;
      if (revealed < text.length) raf.current = requestAnimationFrame(frame);
      else el.textContent = text;
    };
    raf.current = requestAnimationFrame(frame);
  }, [text, speed, delay]);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    let io: IntersectionObserver | null = null;
    if (trigger === "mount") run();
    else {
      io = new IntersectionObserver(
        ([e]) => {
          if (e.isIntersecting) {
            run();
            io?.disconnect();
          }
        },
        { rootMargin: "0px 0px -10% 0px" }
      );
      io.observe(el);
    }

    const host = replayOnHover ? (el.closest(".group") as HTMLElement | null) ?? el : null;
    host?.addEventListener("pointerenter", run);

    return () => {
      io?.disconnect();
      host?.removeEventListener("pointerenter", run);
      cancelAnimationFrame(raf.current);
    };
  }, [run, trigger, replayOnHover]);

  return (
    <Tag ref={ref} className={cn(className)} aria-label={text}>
      {text}
    </Tag>
  );
};

export default ScrambleText;
