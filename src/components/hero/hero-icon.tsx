import {
  CrosshairSimpleIcon,
  FileTextIcon,
  MapTrifoldIcon,
  TargetIcon,
  TrendUpIcon,
  UsersThreeIcon,
  YoutubeLogoIcon,
} from "@phosphor-icons/react";

import type { HeroIconKey } from "@/types/hero";

type HeroIconProps = {
  iconKey: HeroIconKey;
  className?: string;
  size?: number;
};

const iconMap: Record<HeroIconKey, typeof TargetIcon> = {
  focus: TargetIcon,
  strategy: MapTrifoldIcon,
  results: TrendUpIcon,
  readers: UsersThreeIcon,
  articles: FileTextIcon,
  youtube: YoutubeLogoIcon,
  essence: CrosshairSimpleIcon,
};

export const HeroIcon = ({ iconKey, className, size = 28 }: HeroIconProps) => {
  const Icon = iconMap[iconKey];

  return <Icon className={className} size={size} weight="thin" />;
};
