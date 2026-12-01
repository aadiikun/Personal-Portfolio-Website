import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

// Perspective tilt with a moving glare (Aceternity "Comet Card" / "3D Card").
// Children can opt into depth with `[data-depth]` (pixels of translateZ).
const TiltCard = ({ children, className, max = 7 }: { children: ReactNode; className?: string; max?: number }) => {
  const root = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const glare = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      const card = inner.current;
      if (!el || !card || !window.matchMedia("(pointer: fine)").matches) return;

      const rx = gsap.quickTo(card, "rotationX", { duration: 0.6, ease: "power3.out" });
      const ry = gsap.quickTo(card, "rotationY", { duration: 0.6, ease: "power3.out" });
      gsap.set(card, { transformPerspective: 1200, transformStyle: "preserve-3d" });
      gsap.utils.toArray<HTMLElement>("[data-depth]", card).forEach((d) => gsap.set(d, { z: Number(d.dataset.depth) }));

      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        ry((px - 0.5) * max * 2);
        rx(-(py - 0.5) * max * 2);
        if (glare.current) {
          glare.current.style.background = `radial-gradient(600px circle at ${px * 100}% ${py * 100}%, hsl(var(--primary-bright) / 0.08), transparent 45%)`;
        }
        gsap.to(glare.current, { opacity: 1, duration: 0.3 });
      };
      const leave = () => {
        gsap.to(card, { rotationX: 0, rotationY: 0, duration: 1.2, ease: "elastic.out(1, 0.5)" });
        gsap.to(glare.current, { opacity: 0, duration: 0.5 });
      };

      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      return () => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
      };
    },
    { scope: root }
  );

  return (
    <div ref={root} className={cn("h-full", className)}>
      <div ref={inner} className="relative h-full will-change-transform">
        {children}
        <div ref={glare} aria-hidden className="pointer-events-none absolute inset-0 z-10 rounded-2xl opacity-0" />
      </div>
    </div>
  );
};

export default TiltCard;
