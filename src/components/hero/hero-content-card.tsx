"use client";

import { ArrowRightIcon } from "@phosphor-icons/react";
import { motion, useReducedMotion } from "framer-motion";

import { HeroHighlights } from "@/components/hero/hero-highlights";
import { ButtonLink } from "@/components/ui/button-link";
import type { HeroData } from "@/types/hero";

type HeroContentCardProps = {
  data: HeroData;
};

export const HeroContentCard = ({ data }: HeroContentCardProps) => {
  const { featuredPost, highlights } = data;
  const shouldReduceMotion = useReducedMotion();

  return (
    <article className="relative overflow-hidden rounded-lg border border-border/90 [background:var(--card)]">
      <div className="space-y-8 px-6 py-6 sm:px-8 sm:py-8 md:px-7 md:py-7 xl:px-10 xl:py-9">
        <header className="space-y-4">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <p className="text-sm uppercase tracking-[0.08em] text-muted-foreground">
                {featuredPost.eyebrow}
              </p>
              <motion.span
                aria-hidden="true"
                className="inline-block h-5 w-2 rounded-xs bg-foreground"
                animate={
                  shouldReduceMotion
                    ? { opacity: 1 }
                    : {
                        opacity: [1, 0.18, 1],
                        boxShadow: [
                          "0 0 0 rgba(255,255,255,0)",
                          "0 0 12px rgba(255,255,255,0.35)",
                          "0 0 0 rgba(255,255,255,0)",
                        ],
                      }
                }
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : {
                        duration: 1.15,
                        ease: "easeInOut",
                        repeat: Number.POSITIVE_INFINITY,
                      }
                }
              />
            </div>
            <div className="h-px w-15 bg-foreground/60" />
          </div>

          <div className="space-y-4">
            <h1
              id="hero-featured-title"
              className="max-w-[12ch] text-[2.5rem] leading-[0.98] font-medium tracking-[-0.045em] text-foreground sm:text-[3rem] md:text-[3.4rem] xl:text-[4rem]"
            >
              {featuredPost.title}
            </h1>
            <p className="max-w-[28ch] text-lg leading-[1.3] text-muted-foreground sm:text-xl">
              {featuredPost.description}
            </p>
          </div>
        </header>

        <nav
          aria-label="Ações do post em destaque"
          className="flex flex-col gap-3 sm:flex-row sm:flex-wrap"
        >
          <ButtonLink href={featuredPost.primaryCta.href} variant="primary">
            <span>{featuredPost.primaryCta.label}</span>
            <ArrowRightIcon
              className="-translate-x-2 w-0 group-hover:w-5 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-100 ease-in-out"
              size={18}
              weight="bold"
            />
          </ButtonLink>

          <ButtonLink
            href={featuredPost.secondaryCta.href}
            rel="noreferrer noopener"
            target="_blank"
            variant="secondary"
          >
            {featuredPost.secondaryCta.label}
          </ButtonLink>
        </nav>

        <HeroHighlights items={highlights} />
      </div>
    </article>
  );
};
