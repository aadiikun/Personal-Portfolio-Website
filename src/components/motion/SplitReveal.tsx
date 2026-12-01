import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, SplitText, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { useReady } from "./ReadyContext";
import { cn } from "@/lib/utils";

type Mode = "chars" | "words" | "lines";

type Props = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  mode?: Mode;
  /** Play when scrolled into view instead of on page intro */
  onScroll?: boolean;
  delay?: number;
  stagger?: number;
};

const STAGGER: Record<Mode, number> = { chars: 0.028, words: 0.045, lines: 0.1 };

// GSAP SplitText masked reveal: each char / word / line rises out of its own clip box.
const SplitReveal = ({ as: Tag = "div", children, className, mode = "lines", onScroll = false, delay = 0, stagger }: Props) => {
  const ref = useRef<HTMLElement>(null);
  const { ready, introDelay } = useReady();

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      if (prefersReducedMotion()) {
        gsap.set(el, { autoAlpha: 1 });
        return;
      }
      if (!onScroll && !ready) return;

      gsap.set(el, { autoAlpha: 1 });
      SplitText.create(el, {
        type: mode === "chars" ? "words,chars" : mode,
        mask: mode === "chars" ? "words" : mode,
        autoSplit: true,
        onSplit(self) {
          // Masks clip overflow; pad them so descenders (y, j, g) aren't cut.
          gsap.set(self.masks, { paddingBottom: "0.14em", marginBottom: "-0.14em" });
          const targets = mode === "chars" ? self.chars : mode === "words" ? self.words : self.lines;
          return gsap.from(targets, {
            yPercent: 120,
            rotate: mode === "chars" ? 0 : 3,
            transformOrigin: "0% 100%",
            duration: mode === "chars" ? 1.3 : 1.15,
            stagger: stagger ?? STAGGER[mode],
            delay: onScroll ? delay : introDelay + delay,
            scrollTrigger: onScroll ? { trigger: el, start: "top 88%", once: true } : undefined,
          });
        },
      });
    },
    { dependencies: [ready], scope: ref }
  );

  return (
    <Tag ref={ref} className={cn("invisible", className)}>
      {children}
    </Tag>
  );
};

export default SplitReveal;
