"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";

import { HeroOutline } from "@/components/hero/hero-outline";
import type { HeroFigure as HeroFigureData } from "@/types/hero";

type HeroFigureProps = {
  figure: HeroFigureData;
};

export const HeroFigure = ({ figure }: HeroFigureProps) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <figure className="relative mx-auto flex w-full max-w-120 items-end justify-center md:max-w-2xl">
      <motion.div
        className="pointer-events-none absolute left-1/2 top-[14%] h-72 w-[18rem] -translate-x-1/2 rounded-full opacity-60 blur-3xl md:left-[58%] md:top-[10%] md:h-120 md:w-120"
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={
          shouldReduceMotion
            ? { opacity: 0.45 }
            : { opacity: [0.36, 0.52, 0.38] }
        }
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : {
                duration: 6,
                ease: "easeInOut",
                repeat: Number.POSITIVE_INFINITY,
                repeatType: "mirror",
              }
        }
        style={{
          background:
            "radial-gradient(circle, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.06) 34%, rgba(255,255,255,0) 72%)",
        }}
      />

      <div className="pointer-events-none absolute inset-y-[4%] left-[8%] right-[8%] opacity-70 mix-blend-overlay md:left-auto md:right-0 md:w-[56%] md:opacity-95">
        <HeroOutline className="h-full w-full" />
      </div>

      <div className="relative aspect-[0.72] w-full overflow-hidden">
        <Image
          src={figure.src}
          alt={figure.alt}
          fill
          priority
          sizes="(max-width: 768px) 78vw, 42vw"
          className="object-contain object-bottom"
        />
      </div>
      <figcaption className="sr-only">{figure.alt}</figcaption>
    </figure>
  );
};
