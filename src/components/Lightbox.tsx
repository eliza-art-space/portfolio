"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import { categories, type Work } from "@/content/works";
import { asset } from "@/lib/asset";
import { galleryEase } from "./Reveal";

const ZOOM = 2.5;

export function Lightbox({
  works,
  index,
  onClose,
  onNavigate,
}: {
  works: Work[];
  index: number | null;
  onClose: () => void;
  onNavigate: (i: number) => void;
}) {
  const reduce = useReducedMotion();
  const work = index === null ? null : works[index];
  const [view, setView] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  // Reset per-piece state when the piece changes.
  useEffect(() => {
    setView(0);
    setZoomed(false);
  }, [work?.id]);

  const isOpen = work !== null;

  // Scroll lock + focus management.
  useEffect(() => {
    if (!isOpen) return;
    lastFocus.current = document.activeElement as HTMLElement | null;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const t = window.setTimeout(() => closeRef.current?.focus(), 50);
    return () => {
      window.clearTimeout(t);
      document.documentElement.style.overflow = prev;
      lastFocus.current?.focus?.();
    };
  }, [isOpen]);

  const step = useCallback(
    (d: number) => {
      if (index === null) return;
      onNavigate(index + d);
    },
    [index, onNavigate],
  );

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (zoomed) setZoomed(false);
        else onClose();
      } else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, zoomed, onClose, step]);

  const track = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    setOrigin(`${Math.min(100, Math.max(0, x))}% ${Math.min(100, Math.max(0, y))}%`);
  };

  const image = work?.images[view];
  const categoryLabel = work ? categories.find((c) => c.id === work.category)?.label : "";

  return (
    <AnimatePresence>
      {work && index !== null && (
        <motion.div
          key="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${work.title}, artwork detail`}
          className="fixed inset-0 z-50 flex flex-col bg-paper"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduce ? undefined : { opacity: 0 }}
          transition={{ duration: 0.4, ease: galleryEase }}
        >
          {/* Top bar */}
          <div className="flex h-16 shrink-0 items-center justify-between border-b border-hairline px-6 md:px-16">
            <p className="meta text-stone">
              <span className="text-ink">{String(index + 1).padStart(2, "0")}</span> / {String(works.length).padStart(2, "0")}
              <span className="ml-4 hidden sm:inline">{categoryLabel}</span>
            </p>
            <div className="flex items-center gap-6">
              <button onClick={() => step(-1)} className="meta text-stone transition-colors hover:text-ink" aria-label="Previous piece">
                ← Prev
              </button>
              <button onClick={() => step(1)} className="meta text-stone transition-colors hover:text-ink" aria-label="Next piece">
                Next →
              </button>
              <button
                ref={closeRef}
                onClick={onClose}
                className="meta ml-2 text-ink"
                aria-label="Close"
              >
                Close ✕
              </button>
            </div>
          </div>

          <div className="flex min-h-0 flex-1 flex-col overflow-y-auto lg:flex-row lg:overflow-hidden">
            {/* Media */}
            <div className="relative flex min-h-[55vh] flex-1 flex-col lg:min-h-0">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${work.id}-${view}`}
                  className="relative min-h-0 flex-1 p-6 md:p-12"
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.5, ease: galleryEase }}
                >
                  {work.video ? (
                    <div className="flex h-full items-center justify-center">
                      <video
                        key={work.video.src}
                        src={asset(work.video.src)}
                        poster={asset(work.video.poster)}
                        controls
                        playsInline
                        preload="metadata"
                        className="max-h-full w-full bg-ink object-contain"
                        style={{ aspectRatio: `${work.video.w} / ${work.video.h}` }}
                      />
                    </div>
                  ) : image ? (
                    <div
                      className={`relative h-full min-h-[45vh] overflow-hidden ${zoomed ? "cursor-zoom-out" : "cursor-zoom-in"}`}
                      onClick={(e) => {
                        track(e);
                        setZoomed((z) => !z);
                      }}
                      onPointerMove={zoomed ? track : undefined}
                      role="button"
                      tabIndex={0}
                      aria-label={zoomed ? "Zoom out" : "Zoom in to inspect detail"}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setOrigin("50% 50%");
                          setZoomed((z) => !z);
                        }
                      }}
                    >
                      <Image
                        src={asset(image.src)}
                        alt={image.alt}
                        fill
                        sizes="(min-width: 1024px) 70vw, 100vw"
                        className="object-contain transition-transform duration-500 ease-out select-none"
                        style={{ transform: zoomed ? `scale(${ZOOM})` : "scale(1)", transformOrigin: origin }}
                        draggable={false}
                        priority
                      />
                    </div>
                  ) : null}
                </motion.div>
              </AnimatePresence>

              {!work.video && (
                <p className="meta pointer-events-none absolute bottom-3 left-6 text-stone md:left-12">
                  {zoomed ? "Move to inspect · tap to zoom out" : "Tap to zoom"}
                </p>
              )}
            </div>

            {/* Curatorial panel */}
            <aside className="shrink-0 border-t border-hairline px-6 py-10 md:px-12 lg:w-[400px] lg:overflow-y-auto lg:border-t-0 lg:border-l">
              <h2 className="display text-[clamp(2.25rem,3.5vw,3.25rem)]">{work.title}</h2>

              <p className="meta mt-4 text-stone">{categoryLabel}</p>

              {(() => {
                const rows = (
                  [
                    ["Year", work.year],
                    ["Medium", work.medium],
                    [work.video ? "Duration" : "Dimensions", work.dimensions],
                  ] as const
                ).filter(([, v]) => Boolean(v));
                return rows.length ? (
                  <dl className="mt-8 divide-y divide-hairline border-y border-hairline text-[13px]">
                    {rows.map(([k, v]) => (
                      <div key={k} className="grid grid-cols-[7rem_1fr] gap-4 py-3">
                        <dt className="meta pt-0.5 text-stone">{k}</dt>
                        <dd className="text-ink">{v}</dd>
                      </div>
                    ))}
                  </dl>
                ) : null;
              })()}

              {work.notes && <p className="mt-8 text-[15px] leading-relaxed text-ink/85">{work.notes}</p>}

              {work.images.length > 1 && (
                <div className="mt-10">
                  <p className="meta text-stone">Views</p>
                  <div className="mt-4 flex gap-3">
                    {work.images.map((im, i) => (
                      <button
                        key={im.src}
                        onClick={() => setView(i)}
                        aria-label={`View ${i + 1}`}
                        aria-pressed={view === i}
                        className={`relative h-16 w-20 overflow-hidden transition-opacity duration-300 ${
                          view === i ? "opacity-100 outline outline-1 outline-offset-2 outline-ink" : "opacity-50 hover:opacity-100"
                        }`}
                      >
                        <Image src={asset(im.src.replace(/\.webp$/, "-sm.webp"))} alt="" fill sizes="80px" className="object-cover" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
