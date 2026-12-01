import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Article } from "@/data/portfolio";
import SpotlightCard from "./motion/SpotlightCard";
import { cn } from "@/lib/utils";

// Cover image served from Medium's CDN; if it ever fails to load the card simply
// drops the image rather than showing a broken frame.
const Cover = ({ src, alt, className }: { src: string; alt: string; className?: string }) => {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return (
    <div className={cn("relative overflow-hidden rounded-xl border border-border bg-secondary", className)}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-105"
      />
    </div>
  );
};

/** Compact card: cover on top. Used for the Home teaser grid. */
export const ArticleCard = ({ article }: { article: Article }) => (
  <a href={article.url} target="_blank" rel="noopener noreferrer" data-cursor="Read" className="focus-item block h-full">
    <SpotlightCard className="group flex h-full flex-col p-4 md:p-5">
      <Cover src={article.cover} alt="" className="aspect-[16/9]" />
      <div className="flex flex-1 flex-col px-1 pt-5">
        <p className="label">
          {article.date} · {article.readTime}
        </p>
        <h3 className="mt-3 text-xl leading-snug transition-colors duration-500 group-hover:text-primary md:text-2xl">{article.title}</h3>
        <span className="mt-auto inline-flex items-center gap-1 pt-6 text-sm text-foreground/60 transition-colors group-hover:text-foreground">
          Read on Medium
          <ArrowUpRight className="h-4 w-4 transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </SpotlightCard>
  </a>
);

/** Wide editorial row: cover beside the full hook and tags. Used on the Writing page. */
export const ArticleRow = ({ article, index }: { article: Article; index: number }) => (
  <a
    href={article.url}
    target="_blank"
    rel="noopener noreferrer"
    data-cursor="Read"
    className="group grid gap-6 border-t border-border py-10 md:grid-cols-12 md:gap-10 md:py-14"
  >
    <Cover src={article.cover} alt="" className="aspect-[16/9] md:col-span-5" />
    <div className="flex flex-col md:col-span-7">
      <div className="flex items-center justify-between">
        <p className="label">
          {String(index + 1).padStart(2, "0")} · {article.date} · {article.readTime}
        </p>
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border transition-all duration-500 ease-out-expo group-hover:rotate-45 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
      <h2 className="mt-5 text-2xl leading-[1.1] transition-colors duration-500 group-hover:text-primary md:text-4xl">
        {article.title}
      </h2>
      <p className="mt-5 max-w-2xl leading-relaxed text-foreground/60">{article.hook}</p>
      <div className="mt-6 flex flex-wrap gap-2">
        {article.tags.map((t) => (
          <span key={t} className="chip">
            {t}
          </span>
        ))}
      </div>
    </div>
  </a>
);
