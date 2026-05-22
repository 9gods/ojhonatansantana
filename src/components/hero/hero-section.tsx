"use client";

import { motion, useReducedMotion } from "framer-motion";

import { HeroContentCard } from "@/components/hero/hero-content-card";
import { HeroFigure } from "@/components/hero/hero-figure";
import { HeroStatsBar } from "@/components/hero/hero-stats-bar";
import type { HeroData } from "@/types/hero";

type HeroSectionProps = {
  data: HeroData;
};

export const HeroSection = ({ data }: HeroSectionProps) => {
  const shouldReduceMotion = useReducedMotion();

  const transition = shouldReduceMotion
    ? { duration: 0 }
    : { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <section
      aria-labelledby="hero-featured-title"
      className="relative overflow-hidden bg-background"
      style={{
        background:
          "radial-gradient(circle at 72% 18%, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0) 24%), radial-gradient(circle at 18% 22%, rgba(255,255,255,0.025) 0%, rgba(255,255,255,0) 22%), var(--background)",
      }}
    >
      <div className="mx-auto flex w-full max-w-400 flex-col px-6 pb-10 md:px-16 md:pb-18 2xl:px-32">
        <div className="relative grid items-end pt-6 md:grid-cols-[minmax(0,1.02fr)_minmax(24rem,0.98fr)] md:gap-10 md:pt-8 xl:gap-14">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={transition}
            className="order-2 md:order-1 md:pb-22"
          >
            <HeroContentCard data={data} />
          </motion.div>

          <motion.div
            initial={
              shouldReduceMotion ? false : { opacity: 0, y: 36, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              ...transition,
              delay: shouldReduceMotion ? 0 : 0.12,
              duration: shouldReduceMotion ? 0 : 1,
            }}
            className="order-1 md:order-2"
          >
            <HeroFigure figure={data.figure} />
          </motion.div>
        </div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            ...transition,
            delay: shouldReduceMotion ? 0 : 0.26,
          }}
          className="relative mt-6 md:-mt-14 xl:-mt-18"
        >
          <HeroStatsBar items={data.stats} />
        </motion.div>
      </div>
    </section>
  );
};
