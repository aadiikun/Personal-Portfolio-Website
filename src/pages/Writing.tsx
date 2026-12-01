import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { articles, socials } from "@/data/portfolio";
import PageHeader from "@/components/PageHeader";
import { ArticleRow } from "@/components/ArticleCard";

const Writing = () => {
  const list = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.utils.toArray<HTMLElement>(".article-row").forEach((row) => {
        gsap.from(row, { y: 60, autoAlpha: 0, duration: 1.2, scrollTrigger: { trigger: row, start: "top 90%", once: true } });
      });
    },
    { scope: list }
  );

  return (
    <>
      <PageHeader
        eyebrow="Writing"
        title="Field"
        accent="notes."
        aside={
          <a
            href={socials.medium}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm transition-colors hover:border-primary hover:text-primary"
          >
            Follow on Medium
            <ArrowUpRight className="h-4 w-4 transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        }
      >
        <p className="text-lg leading-relaxed text-foreground/75 md:text-xl">
          Long-form on building AI that holds up in production — published on Medium in{" "}
          <span className="text-foreground">Towards Explainable AI</span>.
        </p>
      </PageHeader>

      <section ref={list} data-island="Articles" className="shell pb-24">
        {articles.map((a, i) => (
          <div key={a.url} className="article-row">
            <ArticleRow article={a} index={i} />
          </div>
        ))}
        <div className="border-t border-border" />
      </section>
    </>
  );
};

export default Writing;
