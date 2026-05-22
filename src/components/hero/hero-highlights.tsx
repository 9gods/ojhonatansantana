import { HeroIcon } from "@/components/hero/hero-icon";
import type { HeroListItem } from "@/types/hero";

type HeroHighlightsProps = {
  items: HeroListItem[];
};

export const HeroHighlights = ({ items }: HeroHighlightsProps) => {
  return (
    <ul className="hidden border-t border-border/80 pt-7 md:grid md:grid-cols-3">
      {items.map((item, index) => (
        <li
          key={item.title}
          className={[
            "flex items-center gap-4 px-2",
            index > 0 ? "border-l border-border/80 pl-8" : "pr-8",
          ].join(" ")}
        >
          <HeroIcon
            iconKey={item.iconKey}
            className="shrink-0 text-foreground/70"
            size={34}
          />
          <div className="space-y-1">
            <p className="text-lg leading-none text-foreground">{item.title}</p>
            <p className="text-sm leading-none text-muted-foreground">
              {item.description}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
};
