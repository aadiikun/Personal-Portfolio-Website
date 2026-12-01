import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { caseStudies, caseStudyStatusLabel, workSummary, type CaseStudyStatus } from "@/data/portfolio";
import SplitReveal from "./motion/SplitReveal";
import ScrambleText from "./motion/ScrambleText";

const DOT: Record<CaseStudyStatus, string> = {
  live: "bg-primary",
  development: "bg-amber-400",
  built: "bg-foreground/40",
};

// Live systems pulse; everything else gets a still dot.
const StatusDot = ({ status }: { status: CaseStudyStatus }) => (
  <span className="relative flex h-2 w-2">
    {status === "live" && <span className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-60 ${DOT[status]}`} />}
    <span className={`relative inline-flex h-2 w-2 rounded-full ${DOT[status]}`} />
  </span>
);

// Production work from the day job, told as outcomes: big metrics first,
// then what was built and with what. No internal code is linked.
const CaseStudies = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.utils.toArray<HTMLElement>(".cs-row").forEach((row) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: row, start: "top 80%", once: true } });
        tl.from(row.querySelector(".cs-rule"), { scaleX: 0, transformOrigin: "left", duration: 1.4, ease: "expo.inOut" })
          .from(row.querySelectorAll(".cs-in"), { y: 40, autoAlpha: 0, stagger: 0.07, duration: 1.1 }, 0.2)
          .from(row.querySelectorAll(".cs-metric"), { yPercent: 100, autoAlpha: 0, stagger: 0.08, duration: 1.1 }, 0.35);
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} data-island="Production work" className="shell py-12 md:py-16">
      <div className="mb-10 grid gap-6 md:mb-16 md:grid-cols-12">
        <ScrambleText className="label md:col-span-4 block" text="( 01 ) — Production work" />
        <div className="md:col-span-8">
          <SplitReveal as="h2" mode="lines" onScroll className="display text-4xl md:text-5xl lg:text-6xl">
            Shipped at <span className="serif italic text-primary">work</span>
          </SplitReveal>
          <p className="mt-6 max-w-xl text-foreground/60">{workSummary}</p>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
            {(Object.keys(caseStudyStatusLabel) as CaseStudyStatus[]).map((st) => (
              <span key={st} className="label flex items-center gap-2">
                <StatusDot status={st} /> {caseStudyStatusLabel[st]}
              </span>
            ))}
          </div>
        </div>
      </div>

      {caseStudies.map((cs, i) => (
        <article key={cs.title} className="cs-row relative grid gap-10 pb-16 pt-10 md:grid-cols-12 md:pb-24">
          <div className="cs-rule absolute inset-x-0 top-0 h-px bg-border" />

          <div className="md:col-span-5">
            <div className="cs-in flex items-center gap-3">
              <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
              <StatusDot status={cs.status} />
              <span className="label text-primary">
                {cs.kicker} · {caseStudyStatusLabel[cs.status]}
              </span>
            </div>
            <h3 className="cs-in mt-6 text-3xl leading-[1.05] md:text-4xl">{cs.title}</h3>
            <p className="cs-in mt-6 text-lg leading-relaxed text-foreground/65">{cs.summary}</p>
            {cs.link && (
              <a
                href={cs.link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="cs-in group mt-4 inline-flex items-center gap-1 py-2 text-sm text-foreground/80 hover:text-foreground"
              >
                <span className="link-draw">{cs.link.label}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            )}
          </div>

          <div className="md:col-span-6 md:col-start-7">
            {cs.metrics && (
              <div className="mb-8 grid grid-cols-3 gap-4 border-b border-border pb-8">
                {cs.metrics.map((m) => (
                  <div key={m.label} className="overflow-hidden">
                    <p className="cs-metric display text-2xl tabular-nums text-foreground md:text-4xl">{m.value}</p>
                    <p className="cs-in mt-2 text-xs leading-snug text-muted-foreground md:text-sm">{m.label}</p>
                  </div>
                ))}
              </div>
            )}
            <ul className="space-y-4">
              {cs.points.map((pt) => (
                <li key={pt} className="cs-in flex gap-4 leading-relaxed text-foreground/70">
                  <span className="mt-2.5 h-1 w-3 shrink-0 bg-primary" />
                  {pt}
                </li>
              ))}
            </ul>
            <div className="cs-in mt-8 flex flex-wrap gap-2">
              {cs.stack.map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </article>
      ))}
    </section>
  );
};

export default CaseStudies;
