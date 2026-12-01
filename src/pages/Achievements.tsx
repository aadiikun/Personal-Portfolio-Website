import { useRef } from "react";
import { ArrowUpRight, Star, Trophy, Medal } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { achievements, certifications, proficiency } from "@/data/portfolio";
import PageHeader from "@/components/PageHeader";
import SplitReveal from "@/components/motion/SplitReveal";
import Counter from "@/components/motion/Counter";
import ScrambleText from "@/components/motion/ScrambleText";

const Certifications = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.utils.toArray<HTMLElement>(".cert-row").forEach((row) => {
        gsap.from(row, { y: 50, autoAlpha: 0, duration: 1.1, scrollTrigger: { trigger: row, start: "top 92%", once: true } });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} data-island="Certifications" className="shell py-20 md:py-28">
      <div className="mb-14 grid gap-6 md:grid-cols-12">
        <ScrambleText className="label md:col-span-4 block" text="( 01 ) — Certifications" />
        <SplitReveal as="h2" mode="lines" onScroll className="display text-4xl md:col-span-8 md:text-5xl lg:text-6xl">
          Proof of <span className="serif italic text-primary">practice</span>
        </SplitReveal>
      </div>

      <div className="border-b border-border">
        {certifications.map((cert, i) => (
          <a
            key={cert.title}
            href={cert.link}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="View"
            className="cert-row group relative grid grid-cols-[2.5rem_1fr_auto] items-start gap-x-4 gap-y-2 overflow-hidden border-t border-border py-7 lg:grid-cols-12 lg:items-center lg:gap-6 lg:py-9"
          >
            {/* Fill sweeps up from the floor on hover */}
            <span className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-card transition-transform duration-700 ease-out-expo group-hover:scale-y-100" />

            <span className="font-mono text-xs text-muted-foreground lg:col-span-1">{String(i + 1).padStart(2, "0")}</span>

            <div className="transition-transform duration-700 ease-out-expo group-hover:translate-x-3 lg:col-span-5">
              <h3 className="text-lg leading-tight md:text-2xl">{cert.title}</h3>
              <p className="mt-1 text-sm text-primary">{cert.issuer}</p>
            </div>

            <p className="col-span-2 col-start-2 text-sm leading-relaxed text-foreground/55 [overflow-wrap:anywhere] lg:col-span-4 lg:col-start-auto">
              {cert.description}
            </p>

            <div className="col-start-3 row-start-1 flex items-center justify-end gap-4 lg:col-span-2 lg:col-start-auto lg:row-start-auto">
              <span className="hidden font-mono text-xs text-muted-foreground lg:inline">{cert.date}</span>
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-border transition-all duration-500 ease-out-expo group-hover:rotate-45 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
            <span className="col-span-2 col-start-2 font-mono text-xs text-muted-foreground lg:hidden">
              {cert.date} · View Certificate
            </span>
            <span className="sr-only">View Certificate</span>
          </a>
        ))}
      </div>
    </section>
  );
};

const ICONS = [Trophy, Star, Medal];

// Cards pin and stack; each earlier card recedes as the next slides over it.
const Notable = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      // Stacking only where the screen is tall enough to show a whole card
      // (matches the `tall` breakpoint that makes the cards sticky).
      const mm = gsap.matchMedia();
      mm.add("(min-height: 640px)", () => {
        const cards = gsap.utils.toArray<HTMLElement>(".stack-card");
        cards.forEach((card, i) => {
          if (i === cards.length - 1) return;
          gsap.to(card.firstElementChild, {
            scale: 0.92,
            filter: "brightness(0.45)",
            ease: "none",
            scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top 20%", scrub: true },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} data-island="Achievements" className="shell py-20 md:py-28">
      <div className="mb-14 grid gap-6 md:grid-cols-12">
        <ScrambleText className="label md:col-span-4 block" text="( 02 ) — Notable Achievements" />
        <SplitReveal as="h2" mode="lines" onScroll className="display text-4xl md:col-span-8 md:text-5xl lg:text-6xl">
          Beyond the <span className="serif italic text-primary">code</span>
        </SplitReveal>
      </div>

      <div className="space-y-6 md:space-y-10">
        {achievements.map((a, i) => {
          const Icon = ICONS[i % ICONS.length];
          return (
            <div key={a.title} className="stack-card tall:sticky" style={{ top: `${96 + i * 24}px` }}>
              <div className="origin-top overflow-hidden rounded-3xl border border-border bg-card p-8 md:p-14">
                <div className="flex flex-col justify-between gap-10 md:flex-row">
                  <div className="flex items-start gap-5">
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                      <Icon className="h-6 w-6" />
                    </span>
                    <span className="label pt-1">0{i + 1}</span>
                  </div>
                  {a.date && <span className="display text-5xl text-foreground/15 md:text-7xl">{a.date}</span>}
                </div>
                <h3 className="mt-12 max-w-3xl text-3xl leading-[1.05] md:text-5xl">{a.title}</h3>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground/60">{a.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

const Proficiency = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.utils.toArray<HTMLElement>(".prof-bar").forEach((bar) => {
        gsap.fromTo(
          bar,
          { scaleX: 0 },
          { scaleX: 1, duration: 2, ease: "expo.out", scrollTrigger: { trigger: bar, start: "top 92%", once: true } }
        );
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} data-island="Proficiency" className="shell py-20 md:py-28">
      <div className="mb-14 grid gap-6 md:grid-cols-12">
        <ScrambleText className="label md:col-span-4 block" text="( 03 ) — Skill Proficiency" />
        <SplitReveal as="h2" mode="lines" onScroll className="display text-4xl md:col-span-8 md:text-5xl lg:text-6xl">
          Depth, <span className="serif italic text-primary">measured</span>
        </SplitReveal>
      </div>

      <div className="md:ml-[33.333%]">
        {proficiency.map((s) => (
          <div key={s.name} className="border-t border-border py-7">
            <div className="mb-4 flex items-baseline justify-between">
              <span className="text-xl md:text-2xl">{s.name}</span>
              <Counter value={s.level} suffix="%" className="font-mono text-sm tabular-nums text-primary" />
            </div>
            <div className="h-[3px] w-full overflow-hidden rounded-full bg-secondary">
              <div className="prof-bar h-full origin-left rounded-full bg-primary" style={{ width: `${s.level}%` }} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const Achievements = () => (
  <>
    <PageHeader eyebrow="Milestones" title="Achievements" accent="& Certifications." titleClassName="text-[11vw]">
      <p className="text-xl leading-relaxed text-foreground/75 md:text-2xl">A small intro to my medium sized life.</p>
    </PageHeader>
    <Certifications />
    <Notable />
    <Proficiency />
  </>
);

export default Achievements;
