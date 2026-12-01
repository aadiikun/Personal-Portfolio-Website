import { useRef, type ElementType } from "react";
import { gsap, SplitText, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type Props = { as?: ElementType; text: string; className?: string };

// Words light up one by one, scrubbed to scroll position.
const ScrollFillText = ({ as: Tag = "p", text, className }: Props) => {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!ref.current || prefersReducedMotion()) return;
      SplitText.create(ref.current, {
        type: "words",
        autoSplit: true,
        onSplit(self) {
          return gsap.fromTo(
            self.words,
            { opacity: 0.14 },
            {
              opacity: 1,
              ease: "none",
              stagger: 0.1,
              scrollTrigger: { trigger: ref.current, start: "top 82%", end: "bottom 50%", scrub: 0.6 },
            }
          );
        },
      });
    },
    { scope: ref }
  );

  return (
    <Tag ref={ref} className={cn(className)}>
      {text}
    </Tag>
  );
};

export default ScrollFillText;
