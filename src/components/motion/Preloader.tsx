import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { profile } from "@/data/portfolio";

// Counter 000→100 with a hairline progress bar, then the panel lifts away.
const Preloader = ({ onDone }: { onDone: () => void }) => {
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        onDone();
        return;
      }
      const n = { v: 0 };
      const tl = gsap.timeline({ onComplete: onDone });
      tl.from(".pl-word", { yPercent: 110, duration: 0.9, stagger: 0.06 })
        .to(
          n,
          {
            v: 100,
            duration: 1.4,
            ease: "power2.inOut",
            onUpdate: () => {
              if (count.current) count.current.textContent = String(Math.round(n.v)).padStart(3, "0");
            },
          },
          0.1
        )
        .fromTo(".pl-bar", { scaleX: 0 }, { scaleX: 1, duration: 1.4, ease: "power2.inOut" }, 0.1)
        .to(".pl-inner", { yPercent: -30, autoAlpha: 0, duration: 0.7, ease: "power3.in" }, "+=0.1")
        .to(root.current, { yPercent: -100, duration: 1, ease: "expo.inOut" }, "-=0.35");
    },
    { scope: root }
  );

  return (
    <div ref={root} className="fixed inset-0 z-[95] bg-[hsl(var(--surface))]">
      <div className="pl-inner shell flex h-full flex-col justify-between py-8">
        <div className="flex justify-between overflow-hidden label">
          <span className="pl-word block">Aditya Pandey</span>
          <span className="pl-word block">Portfolio — {new Date().getFullYear()}</span>
        </div>
        <div>
          <div className="flex items-end justify-between overflow-hidden">
            <span className="pl-word serif block text-4xl italic text-foreground/80 md:text-6xl">
              {profile.preloaderLine}
            </span>
            <span ref={count} className="pl-word display block font-mono text-6xl tabular-nums md:text-[7rem]">
              000
            </span>
          </div>
          <div className="pl-bar mt-6 h-px w-full origin-left bg-primary" />
        </div>
      </div>
    </div>
  );
};

export default Preloader;
