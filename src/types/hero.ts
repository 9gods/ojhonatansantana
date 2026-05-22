export type HeroIconKey =
  | "focus"
  | "strategy"
  | "results"
  | "readers"
  | "articles"
  | "youtube"
  | "essence";

export type HeroCta = {
  href: string;
  label: string;
};

export type HeroFeaturedPost = {
  eyebrow: string;
  title: string;
  description: string;
  primaryCta: HeroCta;
  secondaryCta: HeroCta;
};

export type HeroListItem = {
  iconKey: HeroIconKey;
  title: string;
  description: string;
};

export type HeroStatItem = HeroListItem & {
  value: string;
};

export type HeroFigure = {
  alt: string;
  src: string;
  outlineSrc: string;
};

export type HeroData = {
  featuredPost: HeroFeaturedPost;
  highlights: HeroListItem[];
  stats: HeroStatItem[];
  figure: HeroFigure;
};
