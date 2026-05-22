import { HeroIcon } from "@/components/hero/hero-icon";
import type { HeroStatItem } from "@/types/hero";

type HeroStatsBarProps = {
  items: HeroStatItem[];
};

export const HeroStatsBar = ({ items }: HeroStatsBarProps) => {
  return (
    <section
      aria-label="Indicadores de audiência e conteúdo"
      className="overflow-hidden rounded-lg border border-border/90 bg-surface shadow-[0_20px_70px_rgba(0,0,0,0.35)] backdrop-blur-sm"
    >
      <dl className="grid divide-y divide-border/80 md:grid-cols-4 md:divide-x md:divide-y-0">
        {items.map((item) => (
          <div
            key={item.title}
            className="flex items-center gap-4 px-6 py-6 sm:px-7 md:min-h-28 md:px-8"
          >
            <HeroIcon
              iconKey={item.iconKey}
              className="shrink-0 text-foreground/70"
              size={48}
            />
            <div className="space-y-1">
              <dd className="text-[2.2rem] leading-none font-medium tracking-[-0.04em] text-foreground">
                {item.value}
              </dd>
              <dt className="text-[1.1rem] leading-none text-foreground">
                {item.title}
              </dt>
              <p className="text-sm leading-snug text-muted-foreground">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </dl>
    </section>
  );
};
