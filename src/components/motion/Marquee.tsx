import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type Props = { children: ReactNode; speed?: number; reverse?: boolean; className?: string };

// Infinite marquee whose speed and direction react to scroll velocity.
const Marquee = ({ children, speed = 40, reverse = false, className }: Props) => {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!track.current || prefersReducedMotion()) return;
      const loop = gsap.fromTo(
        track.current,
        { xPercent: reverse ? -50 : 0 },
        { xPercent: reverse ? 0 : -50, duration: speed, ease: "none", repeat: -1 }
      );

      let decay: gsap.core.Tween | null = null;
      ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate(self) {
          const boost = gsap.utils.clamp(0, 6, Math.abs(self.getVelocity()) / 250);
          loop.timeScale(1 + boost);
          decay?.kill();
          decay = gsap.to(loop, { timeScale: 1, duration: 1.2, ease: "power3.out" });
        },
      });
    },
    { scope: root }
  );

  return (
    <div ref={root} className={cn("relative flex overflow-hidden", className)}>
      <div ref={track} className="flex w-max shrink-0 will-change-transform">
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
};

export default Marquee;
