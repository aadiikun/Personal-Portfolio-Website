import { useRef } from "react";
import { Brain, Code, Database, Sparkles, BarChart3, Cloud, Server } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { themeColor } from "@/lib/theme";
import { aboutIntro, philosophy, profile, skills, timeline } from "@/data/portfolio";
import PageHeader from "@/components/PageHeader";
import SplitReveal from "@/components/motion/SplitReveal";
import ScrollFillText from "@/components/motion/ScrollFillText";
import SpotlightCard from "@/components/motion/SpotlightCard";
import ScrambleText from "@/components/motion/ScrambleText";
import Terminal, { type TerminalLine } from "@/components/motion/Terminal";

const ICONS: Record<string, typeof Code> = {
  Languages: Code,
  "AI & LLMs": Sparkles,
  "ML/DL Frameworks": Brain,
  Algorithms: Database,
  "Backend & Automation": Server,
  Infrastructure: Cloud,
  "Data Visualisation Tools": BarChart3,
};

// Bento rhythm across a 6-column grid; the AI & LLMs group gets the wide slot.
const BENTO = ["md:col-span-2", "md:col-span-4", "md:col-span-2", "md:col-span-2", "md:col-span-2", "md:col-span-3", "md:col-span-3"];

const Journey = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      // The spine draws itself as you scroll through the timeline.
      gsap.fromTo(
        ".tl-spine",
        { scaleY: 0 },
        { scaleY: 1, ease: "none", scrollTrigger: { trigger: ".tl-list", start: "top 65%", end: "bottom 65%", scrub: true } }
      );
      gsap.utils.toArray<HTMLElement>(".tl-row").forEach((row) => {
        gsap.from(row.querySelectorAll(".tl-in"), {
          y: 40,
          autoAlpha: 0,
          stagger: 0.08,
          scrollTrigger: { trigger: row, start: "top 85%", once: true },
        });
        // The node lights up once the drawing spine reaches it.
        gsap.to(row.querySelector(".tl-node"), {
          backgroundColor: themeColor("--primary"),
          borderColor: themeColor("--primary"),
          scale: 1.3,
          duration: 0.4,
          scrollTrigger: { trigger: row, start: "top 65%", toggleActions: "play none none reverse" },
        });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} data-island="Journey" className="shell py-24 md:py-36">
      <div className="mb-16 grid gap-6 md:grid-cols-12">
        <ScrambleText className="label md:col-span-4 block" text="( 01 ) — My Journey" />
        <SplitReveal as="h2" mode="lines" onScroll className="display text-4xl md:col-span-8 md:text-5xl lg:text-6xl">
          Experience <span className="serif italic text-foreground/50">&</span> education
        </SplitReveal>
      </div>

      <div className="tl-list relative">
        <div className="absolute bottom-0 left-[7px] top-0 w-px bg-border md:left-[calc(33.333%+7px)]">
          <div className="tl-spine h-full w-full origin-top bg-primary" />
        </div>

        {timeline.map((item) => (
          <div key={item.title} className="tl-row group relative grid gap-3 pb-14 pl-10 md:grid-cols-3 md:gap-0 md:pb-20 md:pl-0">
            <div className="tl-node absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-2 border-foreground/30 bg-background md:left-[33.333%]" />
            <p className="tl-in font-mono text-sm text-muted-foreground md:pr-16 md:text-right">{item.year}</p>
            <div className="md:col-span-2 md:pl-16">
              <h3 className="tl-in text-xl leading-tight transition-colors duration-500 group-hover:text-primary md:text-3xl">
                {item.title}
              </h3>
              <p className="tl-in mt-4 max-w-2xl leading-relaxed text-foreground/60">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const Skills = () => (
  <section data-island="Skills" className="shell py-24 md:py-36">
    <div className="mb-16 grid gap-6 md:grid-cols-12">
      <ScrambleText className="label md:col-span-4 block" text="( 02 ) — Skills & Expertise" />
      <SplitReveal as="h2" mode="lines" onScroll className="display text-4xl md:col-span-8 md:text-5xl lg:text-6xl">
        The <span className="serif italic text-primary">toolkit</span>
      </SplitReveal>
    </div>

    <div className="focus-group grid gap-4 md:grid-cols-6">
      {skills.map((group, i) => {
        const Icon = ICONS[group.category] ?? Code;
        return (
          <SpotlightCard key={group.category} className={`focus-item group flex min-h-[15rem] flex-col justify-between p-7 ${BENTO[i] ?? "md:col-span-2"}`}>
            <div className="flex items-start justify-between">
              <Icon className="h-6 w-6 text-primary transition-transform duration-700 ease-out-expo group-hover:rotate-[-12deg] group-hover:scale-110" />
              <span className="label">0{i + 1}</span>
            </div>
            <div>
              <h3 className="mb-5 text-2xl">{group.category}</h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span key={skill} className="chip hover:border-primary hover:text-foreground">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </SpotlightCard>
        );
      })}
    </div>
  </section>
);

const Philosophy = () => (
  <section data-island="Philosophy" className="shell py-24 md:py-40">
    <div className="grid gap-10 md:grid-cols-12">
      <ScrambleText className="label md:col-span-4 block" text="( 03 ) — My Philosophy" />
      <div className="md:col-span-8">
        <ScrollFillText text={philosophy[0]} className="text-2xl font-medium leading-[1.2] tracking-[-0.03em] md:text-4xl" />
        <SplitReveal as="p" mode="lines" onScroll className="serif mt-14 text-3xl italic leading-tight text-primary md:text-5xl">
          {philosophy[1]}
        </SplitReveal>
      </div>
    </div>
  </section>
);

// Every line here is a fact from the resume / performance review.
const WHOAMI: TerminalLine[] = [
  { cmd: "whoami", out: ["aditya pandey (aadi) — ai & automation engineer"] },
  { cmd: "cat role.txt", out: ["sole engineer for AI systems @ IILM University", "requirements → design → build → deploy → maintain"] },
  {
    cmd: "ls ~/shipped",
    out: ["hr-ops-platform/   guru-ai/   finance-erp/", "content-factory/   admissions-outreach/   +6 more"],
  },
  { cmd: "uptime", out: ["5+ months continuous, single-handed ops"] },
  { cmd: "cat stack.txt", out: ["langgraph · rag · fastapi · celery · n8n · postgres · docker · nginx"] },
];

const Whoami = () => (
  <section data-island="whoami" className="shell pb-8 md:pb-16">
    <div className="grid gap-8 md:grid-cols-12 md:items-center">
      <div className="md:col-span-4">
        <ScrambleText className="label block" text="( 00 ) — $ whoami" />
        <p className="mt-6 max-w-xs text-foreground/60">
          The short version, straight from the shell. Everything below it is the long one.
        </p>
      </div>
      <Terminal lines={WHOAMI} title="aadi@iilm — zsh" className="md:col-span-8" />
    </div>
  </section>
);

const About = () => (
  <>
    <PageHeader
      eyebrow="About me"
      title="About"
      accent="me."
      aside={
        <div className="space-y-2 text-sm text-muted-foreground">
          <p>{profile.cardSubtitle}</p>
          <p>{profile.location}</p>
        </div>
      }
    >
      <p className="text-xl leading-relaxed text-foreground/75 md:text-2xl">{aboutIntro}</p>
    </PageHeader>
    <Whoami />
    <Journey />
    <Skills />
    <Philosophy />
  </>
);

export default About;
