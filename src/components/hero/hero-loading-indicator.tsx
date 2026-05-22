"use client";

import { CircleNotchIcon } from "@phosphor-icons/react";

import { HeroOutline } from "@/components/hero/hero-outline";

export const HeroLoadingIndicator = () => {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-background">
      <div className="relative flex flex-col items-center justify-center gap-8">
        <div className="relative h-32 w-20 text-foreground">
          <HeroOutline compact className="h-full w-full text-foreground" />
        </div>
        <CircleNotchIcon
          size={22}
          weight="bold"
          className="animate-spin text-foreground/70"
        />
      </div>
    </div>
  );
};
