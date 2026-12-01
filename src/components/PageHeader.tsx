import { useRef, type ReactNode } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { useReady } from "./motion/ReadyContext";
import SplitReveal from "./motion/SplitReveal";
import DotGrid from "./motion/DotGrid";
import { cn } from "@/lib/utils";

type Props = {
  eyebrow: string;
  title: ReactNode;
  accent?: ReactNode;
  aside?: ReactNode;
  children?: ReactNode;
  /** Overrides the title size, e.g. for long single words on small screens */
  titleClassName?: string;
};

// Shared inner-page hero: mono eyebrow, giant char-split title with a serif
// italic accent line, and a meta row that fades in under a drawn hairline.
const PageHeader = ({ eyebrow, title, accent, aside, children, titleClassName }: Props) => {
  const root = useRef<HTMLDivElement>(null);
  const { ready, introDelay } = useReady();

  useGSAP(
    () => {
      if (!ready || prefersReducedMotion()) return;
      gsap.from(".ph-grid", { autoAlpha: 0, duration: 2, delay: introDelay });
      gsap.from(".ph-line", { scaleX: 0, transformOrigin: "left", duration: 1.6, ease: "expo.inOut", delay: introDelay + 0.2 });
      gsap.from(".ph-fade", { y: 20, autoAlpha: 0, duration: 1.1, stagger: 0.08, delay: introDelay + 0.5 });
    },
    { scope: root, dependencies: [ready] }
  );

  return (
    <div ref={root} className="relative overflow-hidden">
      {/* Dotted glow field, faded out toward the edges so it sits behind the type */}
      <div
        aria-hidden
        className="ph-grid absolute inset-0 [mask-image:radial-gradient(ellipse_75%_70%_at_70%_35%,#000_10%,transparent_75%)]"
      >
        <DotGrid />
      </div>

      <section className="shell relative pb-16 pt-36 md:pb-24 md:pt-48">
        <div className="ph-fade mb-8 flex items-center gap-3">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          <span className="label">{eyebrow}</span>
        </div>
        <h1 className={cn("display text-[13vw] md:text-[8vw] lg:text-[6.5rem]", titleClassName)}>
          <SplitReveal as="span" mode="chars" className="block">
            {title}
          </SplitReveal>
          {accent && (
            <SplitReveal as="span" mode="chars" delay={0.15} className="serif block italic text-primary md:pl-[12vw]">
              {accent}
            </SplitReveal>
          )}
        </h1>
        <div className="ph-line mt-12 h-px w-full bg-border md:mt-16" />
        <div className="mt-8 grid gap-8 md:grid-cols-12">
          <div className="ph-fade md:col-span-7">{children}</div>
          {aside && <div className="ph-fade md:col-span-4 md:col-start-9">{aside}</div>}
        </div>
      </section>
    </div>
  );
};

export default PageHeader;
