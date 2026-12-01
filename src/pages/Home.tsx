import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, ArrowRight } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { articles, featuredProjects, homeStats, profile, projectCategories, projects, skills } from "@/data/portfolio";
import { ArticleCard } from "@/components/ArticleCard";
import ShaderCanvas from "@/components/motion/ShaderCanvas";
import SplitReveal from "@/components/motion/SplitReveal";
import ScrollFillText from "@/components/motion/ScrollFillText";
import Magnetic from "@/components/motion/Magnetic";
import Marquee from "@/components/motion/Marquee";
import Counter from "@/components/motion/Counter";
import SpotlightCard from "@/components/motion/SpotlightCard";
import TiltCard from "@/components/motion/TiltCard";
import { useReady } from "@/components/motion/ReadyContext";
import ScrambleText from "@/components/motion/ScrambleText";

const EASE = [0.16, 1, 0.3, 1] as const;

const BuildRotator = () => {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % profile.builds.length), 2400);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="relative inline-flex h-[1.15em] overflow-hidden align-bottom">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={profile.builds[i]}
          className="serif inline-block whitespace-nowrap italic text-primary"
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          {profile.builds[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};

const Hero = () => {
  const root = useRef<HTMLElement>(null);
  const { ready, introDelay } = useReady();

  useGSAP(
    () => {
      if (!ready || prefersReducedMotion()) return;
      gsap.from(".hero-fade", { y: 24, autoAlpha: 0, duration: 1.2, stagger: 0.08, delay: introDelay + 0.55 });
      gsap.from(".hero-line", { scaleX: 0, transformOrigin: "left", duration: 1.6, delay: introDelay + 0.3, ease: "expo.inOut" });
      // Scroll-out: content drifts up and fades while the shader dims.
      gsap.to(".hero-content", {
        yPercent: -18,
        autoAlpha: 0.15,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(".hero-bg", {
        scale: 1.15,
        autoAlpha: 0.35,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
    },
    { scope: root, dependencies: [ready] }
  );

  return (
    <section ref={root} className="relative flex min-h-[100svh] flex-col overflow-hidden">
      <div className="hero-bg absolute inset-0">
        <ShaderCanvas />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/45 to-background md:via-transparent" />
      </div>

      <div className="hero-content shell relative flex flex-1 flex-col justify-end pb-10 pt-32 md:pb-14">
        <div className="hero-fade mb-8 flex items-center gap-3 md:mb-10">
          <span className="label text-foreground/80">Hi, I'm {profile.shortName}</span>
          <span className="h-px w-10 bg-foreground/30" />
          <span className="label">{profile.location}</span>
        </div>

        <h1 className="display text-[15vw] md:text-[10vw] lg:text-[8.5vw] 2xl:text-[8rem]">
          <SplitReveal as="span" mode="chars" className="block">
            Aditya
          </SplitReveal>
          <SplitReveal as="span" mode="chars" delay={0.12} className="block pl-[8vw] md:pl-[18vw]">
            Pandey<span className="text-primary">.</span>
          </SplitReveal>
        </h1>

        <div className="hero-line mt-10 h-px w-full bg-border md:mt-14" />

        <div className="mt-8 grid gap-10 gap-y-8 md:grid-cols-2 md:items-end xl:grid-cols-12">
          <div className="hero-fade md:col-span-2 xl:col-span-5">
            <p className="text-2xl leading-tight tracking-tight md:text-3xl">
              {profile.buildsLead} <br className="sm:hidden" />
              <BuildRotator />
            </p>
          </div>
          <p className="hero-fade max-w-md text-[15px] leading-relaxed text-foreground/65 xl:col-span-4">{profile.intro}</p>
          <div className="hero-fade flex flex-wrap items-center gap-3 md:justify-end xl:col-span-3">
            <Magnetic>
              <Link
                to="/projects"
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-foreground pl-5 pr-2 text-sm font-medium text-background"
              >
                <span className="roll">
                  <span>View My Work</span>
                  <span>View My Work</span>
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform duration-500 ease-out-expo group-hover:rotate-[-45deg]">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            </Magnetic>
            <Magnetic>
              <Link
                to="/contact"
                className="group inline-flex h-12 items-center rounded-full border border-border px-5 text-sm backdrop-blur-md transition-colors hover:border-foreground/40"
              >
                <span className="roll">
                  <span>Get In Touch</span>
                  <span>Get In Touch</span>
                </span>
              </Link>
            </Magnetic>
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-12 items-center gap-1 px-2 text-sm text-foreground/80 hover:text-foreground"
            >
              <span className="link-draw">Resume</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
      </div>

      <div className="hero-fade shell relative flex items-center justify-between pb-6">
        <span className="label flex items-center gap-2">
          <ArrowDownRight className="h-3.5 w-3.5 animate-bounce" /> Scroll
        </span>
        <span className="label hidden md:block">Machine Learning · Deep Learning · Generative AI</span>
      </div>
    </section>
  );
};

const Intro = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        ".intro-photo",
        { clipPath: "inset(100% 0% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.6,
          ease: "expo.inOut",
          scrollTrigger: { trigger: ".intro-photo", start: "top 85%", once: true },
        }
      );
      gsap.fromTo(
        ".intro-photo img",
        { yPercent: -12, scale: 1.25 },
        { yPercent: 12, scale: 1.1, ease: "none", scrollTrigger: { trigger: ".intro-photo", start: "top bottom", end: "bottom top", scrub: true } }
      );
    },
    { scope: root }
  );

  return (
    <section ref={root} data-island="Intro" className="shell py-28 md:py-44">
      <div className="mb-14 flex items-center justify-between">
        <ScrambleText className="label block" text="( 01 ) — Intro" />
        <span className="label hidden md:block">{profile.cardSubtitle}</span>
      </div>

      <div className="grid gap-14 md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="relative">
            <div className="intro-photo relative aspect-[3/4] overflow-hidden rounded-2xl bg-card">
              <img src={profile.photo} alt={profile.shortName} className="h-full w-full object-cover object-[50%_22%]" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
              <span className="absolute left-4 top-4 rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
                {profile.badge}
              </span>
              <div className="absolute inset-x-4 bottom-4">
                <p className="text-sm font-medium">{profile.cardTitle}</p>
                <p className="mt-0.5 text-xs text-foreground/60">{profile.cardSubtitle}</p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {profile.cardTags.map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
            </div>
            <p className="label mt-4">{profile.cardFooter}</p>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-16 md:col-span-8 md:pl-10">
          <ScrollFillText
            text={profile.intro}
            className="text-2xl font-medium leading-[1.15] tracking-[-0.03em] md:text-3xl lg:text-4xl xl:text-[2.6rem]"
          />
          <div className="grid grid-cols-3 border-t border-border">
            {homeStats.map((s, i) => (
              <div key={s.label} className={`pt-6 ${i > 0 ? "border-l border-border pl-4 md:pl-8" : ""}`}>
                <Counter value={s.value} suffix={s.suffix} className="display block text-4xl tabular-nums md:text-6xl" />
                <p className="mt-3 text-xs leading-snug text-muted-foreground md:text-sm">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const SkillsMarquee = () => {
  const all = skills.flatMap((g) => g.items);
  const half = Math.ceil(all.length / 2);
  const row = (items: string[]) =>
    items.map((s, i) => (
      <span key={s + i} className="flex items-center">
        <span className={i % 2 ? "serif italic text-foreground/50" : ""}>{s}</span>
        <span className="mx-6 text-primary md:mx-10">✦</span>
      </span>
    ));

  return (
    <section data-island="Toolkit" className="space-y-2 border-y border-border py-10 text-4xl font-medium tracking-[-0.04em] md:space-y-4 md:py-14 md:text-6xl">
      <Marquee speed={55}>{row(all.slice(0, half))}</Marquee>
      <Marquee speed={60} reverse>
        {row(all.slice(half))}
      </Marquee>
    </section>
  );
};

// External projects open their demo or repo; production work without a public
// link points at the case studies on the Projects page.
const FeaturedLink = ({ href, children }: { href?: string; children: ReactNode }) => {
  const cls = "focus-item block pin:w-[min(46rem,70vw)]";
  if (!href) {
    return (
      <Link to="/projects" data-cursor="Details" className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" data-cursor={href.includes("github.com") ? "Code" : "Live"} className={cls}>
      {children}
    </a>
  );
};

const Featured = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (min-height: 640px)", () => {
        const track = root.current!.querySelector<HTMLElement>(".hs-track")!;
        const distance = () => track.scrollWidth - window.innerWidth;
        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: ".hs-pin",
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
        gsap.fromTo(".hs-progress", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: ".hs-pin", start: "top top", end: () => `+=${distance()}`, scrub: true } });
        // Each card's number drifts against the horizontal motion.
        gsap.utils.toArray<HTMLElement>(".hs-num").forEach((el) => {
          gsap.fromTo(el, { xPercent: 40 }, { xPercent: -40, ease: "none", scrollTrigger: { trigger: el, containerAnimation: tween, start: "left right", end: "right left", scrub: true } });
        });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} data-island="Selected work" className="pt-28 md:pt-40">
      <div className="shell mb-12 flex flex-col justify-between gap-6 md:mb-0 md:flex-row md:items-end">
        <div>
          <ScrambleText className="label block" text="( 02 ) — Selected work" />
          <SplitReveal as="h2" mode="lines" onScroll className="display mt-6 text-4xl md:text-6xl lg:text-7xl">
            Featured <span className="serif italic text-primary">Projects</span>
          </SplitReveal>
        </div>
        <p className="max-w-xs text-sm text-muted-foreground">Some of my recent work in AI and Data Science</p>
      </div>

      <div className="hs-pin pin:flex pin:h-[100svh] pin:flex-col pin:justify-center pin:overflow-hidden">
        <div className="hs-track focus-group flex flex-col gap-5 px-5 pin:w-max pin:flex-row pin:gap-8 pin:px-10 pin:pl-[max(2.5rem,calc((100vw-1400px)/2+2.5rem))]">
          {featuredProjects.map((p, i) => {
            const live = !!p.href && !p.href.includes("github.com");
            return (
              <FeaturedLink key={p.title} href={p.href}>
                <TiltCard max={5}>
                  <SpotlightCard className="group flex h-full min-h-[22rem] flex-col justify-between p-7 pin:h-[64svh] pin:p-10">
                    {live && <span className="border-trail" aria-hidden />}
                    <div className="flex items-start justify-between">
                      <span className="flex items-center gap-3">
                        <span className="label text-primary">{p.category}</span>
                        {live && (
                          <span className="flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-2 py-0.5 font-mono text-[11px] uppercase tracking-[0.14em] text-primary">
                            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" /> Live demo
                          </span>
                        )}
                      </span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-border transition-all duration-500 ease-out-expo group-hover:rotate-45 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>

                    <span className="hs-num pointer-events-none select-none self-end font-medium leading-none tracking-[-0.06em] text-foreground/[0.05] text-[7rem] md:text-[12rem]">
                      0{i + 1}
                    </span>

                    <div>
                      <h3 className="text-2xl leading-[1.05] md:text-4xl">{p.title}</h3>
                      <p className="mt-4 max-w-lg text-foreground/60">{p.description}</p>
                      <div className="mt-6 flex flex-wrap gap-2">
                        {p.tech.map((t) => (
                          <span key={t} className="chip group-hover:border-foreground/20">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </SpotlightCard>
                </TiltCard>
              </FeaturedLink>
            );
          })}

          <Link
            to="/projects"
            data-cursor="All work"
            className="group flex min-h-[16rem] flex-col justify-between rounded-2xl bg-primary p-7 text-primary-foreground pin:h-[64svh] pin:w-[min(30rem,40vw)] pin:p-10"
          >
            <span className="label text-primary-foreground/70">{projects.length} projects · {projectCategories.length - 1} disciplines</span>
            <div>
              <p className="display text-4xl md:text-6xl">View All Projects</p>
              <p className="serif mt-2 text-2xl italic md:text-3xl">With Demo</p>
            </div>
            <ArrowRight className="h-8 w-8 transition-transform duration-700 ease-out-expo group-hover:translate-x-3" />
          </Link>
        </div>
        <div className="shell mt-10 hidden pin:block">
          <div className="h-px w-full bg-border">
            <div className="hs-progress h-px w-full origin-left bg-primary" />
          </div>
        </div>
      </div>
    </section>
  );
};

const WritingTeaser = () => (
  <section data-island="Writing" className="shell pt-28 md:pt-40">
    <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
      <div>
        <ScrambleText className="label block" text="( 03 ) — Writing" />
        <SplitReveal as="h2" mode="lines" onScroll className="display mt-6 text-4xl md:text-6xl lg:text-7xl">
          Field <span className="serif italic text-primary">notes</span>
        </SplitReveal>
      </div>
      <Link to="/writing" className="group inline-flex items-center gap-1 text-sm text-foreground/70 hover:text-foreground">
        <span className="link-draw">All writing</span>
        <ArrowRight className="h-4 w-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-1" />
      </Link>
    </div>
    <div className="focus-group grid gap-4 md:grid-cols-3">
      {articles.map((a) => (
        <ArticleCard key={a.url} article={a} />
      ))}
    </div>
  </section>
);

const Home = () => (
  <>
    <Hero />
    <Intro />
    <SkillsMarquee />
    <Featured />
    <WritingTeaser />
    <div className="h-24 md:h-32" />
  </>
);

export default Home;
