"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { site } from "@/content/site";
import { asset } from "@/lib/asset";
import { Bio } from "./Bio";
import { galleryEase } from "./Reveal";

export function Hero() {
  const reduce = useReducedMotion();

  const fade = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, ease: galleryEase, delay },
        };

  return (
    <section id="top" className="px-6 pt-28 pb-24 md:px-16 md:pt-40 md:pb-36">
      <div className="grid grid-cols-1 gap-y-14 md:grid-cols-12 md:gap-x-8">
        <div className="flex flex-col justify-between md:col-span-7 md:pr-8">
          <div>
            <motion.p {...fade(0)} className="meta text-stone">
              <span className="text-ink">00</span>&nbsp;&nbsp;/&nbsp;&nbsp;Production Design · Set · Props · Light
            </motion.p>
            <motion.h1
              {...fade(0.08)}
              className="display mt-8 text-[clamp(2.75rem,7vw,7.5rem)]"
            >
              <span className="block">{site.headline[0]}</span>
              <span className="block italic">{site.headline[1]}</span>
            </motion.h1>
          </div>
          <motion.div {...fade(0.16)} className="mt-12 border-t border-hairline pt-6 md:mt-16">
            <Bio className="max-w-[62ch] text-[15px] leading-relaxed text-ink/85 md:text-[16px]" />
            <p className="mt-6 text-[15px] md:text-[16px]">
              <a
                href={site.linkedin}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-ink underline decoration-ink/40 decoration-[1.5px] underline-offset-[5px] transition-colors duration-300 hover:decoration-ink"
              >
                Eliza Herman on LinkedIn <span aria-hidden className="text-[0.8em]">↗</span>
              </a>
            </p>
            <a href="#works" className="group meta mt-8 inline-block text-ink">
              Selected Works{" "}
              <span className="inline-block transition-transform duration-500 ease-gallery group-hover:translate-y-0.5">↓</span>
            </a>
          </motion.div>
        </div>

        <motion.figure {...fade(0.12)} className="md:col-span-5 md:mt-16">
          <div className="relative aspect-square overflow-hidden bg-hairline/50">
            <Image
              src={asset("/media/eliza-profile.webp")}
              alt="Eliza Herman seated beside her Hoboken Girl Tern decoy in a gallery"
              fill
              priority
              sizes="(min-width: 768px) 40vw, 100vw"
              className="object-cover object-[62%_50%]"
            />
          </div>
          <figcaption className="mt-4 flex items-baseline justify-between gap-6 text-[13px] text-stone">
            <span>
              <span className="text-ink">Eliza Herman</span> with the Hoboken Girl Tern decoy
            </span>
          </figcaption>
        </motion.figure>
      </div>
    </section>
  );
}
