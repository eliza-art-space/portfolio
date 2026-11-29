"use client";

import Image from "next/image";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { useMemo, useState } from "react";
import { categories, works, type Aspect, type Category, type Work } from "@/content/works";
import { asset } from "@/lib/asset";
import { Caption } from "./Caption";
import { useLightbox } from "./LightboxContext";
import { galleryEase, Reveal } from "./Reveal";

const aspectClass: Record<Aspect, string> = {
  "4/5": "aspect-[4/5]",
  "1/1": "aspect-square",
  "16/10": "aspect-[16/10]",
};

type Filter = "all" | Category;

export function Gallery() {
  const [filter, setFilter] = useState<Filter>("all");
  const { open } = useLightbox();
  const reduce = useReducedMotion();

  const visible = useMemo(
    () => (filter === "all" ? works : works.filter((w) => w.category === filter)),
    [filter],
  );

  return (
    <section id="works" className="border-t border-hairline px-6 pt-16 pb-32 md:px-16 md:pt-24 md:pb-48">
      <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <Reveal>
          <p className="meta text-stone">
            <span className="text-ink">01</span>&nbsp;&nbsp;/&nbsp;&nbsp;Selected Works
          </p>
          <h2 className="display mt-5 text-[clamp(2.5rem,5vw,4.5rem)]">Selected Works</h2>
        </Reveal>

        <Reveal delay={0.08}>
          <LayoutGroup id="filters">
            <div
              role="tablist"
              aria-label="Filter works by category"
              className="-mx-1 flex flex-wrap gap-x-6 gap-y-3 text-[13px]"
            >
              {categories.map((c) => {
                const active = filter === c.id;
                const count = c.id === "all" ? works.length : works.filter((w) => w.category === c.id).length;
                return (
                  <button
                    key={c.id}
                    role="tab"
                    aria-selected={active}
                    aria-controls="works-grid"
                    onClick={() => setFilter(c.id)}
                    className={`relative px-1 pb-2 transition-colors duration-300 ${
                      active ? "text-ink" : "text-stone hover:text-ink"
                    }`}
                  >
                    {c.label}
                    <sup className="meta ml-1 text-[9px] text-stone">{String(count).padStart(2, "0")}</sup>
                    {active && (
                      <motion.span
                        layoutId="filter-underline"
                        className="absolute inset-x-1 -bottom-px h-px bg-ink"
                        transition={reduce ? { duration: 0 } : { duration: 0.5, ease: galleryEase }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </LayoutGroup>
        </Reveal>
      </div>

      <AnimatePresence mode="wait">
        <motion.ul
          key={filter}
          id="works-grid"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduce ? undefined : { opacity: 0 }}
          transition={{ duration: 0.35, ease: galleryEase }}
          className="mt-16 grid grid-cols-1 gap-x-12 gap-y-20 md:mt-24 md:grid-cols-2 md:gap-y-24 md:pb-32"
        >
          {visible.map((work, i) => (
            <li key={work.id} className={i % 2 === 1 ? "md:translate-y-32" : undefined}>
              <Reveal delay={(i % 2) * 0.08}>
                <WorkCard work={work} index={works.indexOf(work) + 1} onOpen={() => open(work.id, visible)} />
              </Reveal>
            </li>
          ))}
        </motion.ul>
      </AnimatePresence>
    </section>
  );
}

function WorkCard({ work, index, onOpen }: { work: Work; index: number; onOpen: () => void }) {
  const cover = work.images[0];
  const src = cover ? cover.src.replace(/\.webp$/, "-sm.webp") : work.video!.poster;
  const alt = cover ? cover.alt : `Still from ${work.title}`;

  return (
    <button
      type="button"
      onClick={onOpen}
      className="group block w-full text-left"
      aria-label={`View ${work.title}`}
    >
      <div className={`relative overflow-hidden bg-hairline/50 ${aspectClass[work.aspect]}`}>
        <Image
          src={asset(src)}
          alt={alt}
          fill
          sizes="(min-width: 768px) 45vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
        />
        {work.video && (
          <span className="meta absolute bottom-4 left-4 flex items-center gap-2 bg-paper/85 px-2.5 py-1.5 text-ink backdrop-blur-sm">
            <span aria-hidden className="text-[8px]">▶</span> Video
          </span>
        )}
        {work.images.length > 1 && (
          <span className="meta absolute bottom-4 left-4 bg-paper/85 px-2.5 py-1.5 text-ink backdrop-blur-sm">
            {work.images.length} views
          </span>
        )}
      </div>
      <div className="mt-5 grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-x-3">
        <span className="meta text-stone">{String(index).padStart(2, "0")}</span>
        <Caption work={work} />
        <span className="meta translate-x-[-4px] text-ink opacity-0 transition-all duration-500 ease-out group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:opacity-100">
          View Piece →
        </span>
      </div>
    </button>
  );
}
