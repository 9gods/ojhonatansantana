import { cache } from "react";

import { mockHeroData } from "@/lib/hero/mock-hero-data";
import type { HeroData } from "@/types/hero";

export const getHeroData = cache(async (): Promise<HeroData> => {
  return mockHeroData;
});
