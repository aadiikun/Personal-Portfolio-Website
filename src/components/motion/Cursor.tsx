import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { themeColor } from "@/lib/theme";

// Ring is drawn at its largest (labelled) size and scaled down, so label text
// renders crisply at scale 1.
const SCALE = { idle: 0.42, link: 0.66, label: 1 } as const;
type Mode = keyof typeof SCALE;

// Two-part cursor: a precise dot and a lagging ring. The ring swells over
// links, and over any [data-cursor="Label"] element it becomes a labelled disc.
const Cursor = () => {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    setEnabled(true);
    document.body.classList.add("has-cursor");
    return () => document.body.classList.remove("has-cursor");
  }, []);

  useEffect(() => {
    if (!enabled || !dot.current || !ring.current) return;
    const d = dot.current;
    const r = ring.current;
    const dx = gsap.quickTo(d, "x", { duration: 0.12, ease: "power3.out" });
    const dy = gsap.quickTo(d, "y", { duration: 0.12, ease: "power3.out" });
    const rx = gsap.quickTo(r, "x", { duration: 0.55, ease: "power3.out" });
    const ry = gsap.quickTo(r, "y", { duration: 0.55, ease: "power3.out" });
    gsap.set(r, { scale: SCALE.idle });

    let mode: Mode = "idle";
    const setMode = (next: Mode, text = "") => {
      if (next === mode) return;
      mode = next;
      setLabel(text);
      gsap.to(r, {
        scale: SCALE[next],
        backgroundColor: themeColor("--primary", next === "label" ? 1 : 0),
        borderColor: themeColor("--foreground", next === "label" ? 0 : 0.55),
        duration: 0.5,
        ease: "expo.out",
      });
      gsap.to(d, { scale: next === "idle" ? 1 : 0, duration: 0.3 });
    };

    const move = (e: PointerEvent) => {
      gsap.set([d, r], { autoAlpha: 1 });
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
      const t = e.target as Element | null;
      const labelled = t?.closest<HTMLElement>("[data-cursor]");
      if (labelled) setMode("label", labelled.dataset.cursor);
      else if (t?.closest("a, button, [role='button'], input, textarea")) setMode("link");
      else setMode("idle");
    };
    const hide = () => gsap.to([d, r], { autoAlpha: 0, duration: 0.3 });
    const down = () => gsap.to(r, { scale: SCALE[mode] * 0.8, duration: 0.2 });
    const up = () => gsap.to(r, { scale: SCALE[mode], duration: 0.5, ease: "elastic.out(1, 0.4)" });

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    document.documentElement.addEventListener("pointerleave", hide);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      document.documentElement.removeEventListener("pointerleave", hide);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={ring}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[100] -ml-12 -mt-12 flex h-24 w-24 items-center justify-center rounded-full border-2 opacity-0"
        style={{ borderColor: "hsl(var(--foreground) / 0.55)" }}
      >
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-primary-foreground">{label}</span>
      </div>
      <div
        ref={dot}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[100] -ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-foreground opacity-0 mix-blend-difference"
      />
    </>
  );
};

export default Cursor;
