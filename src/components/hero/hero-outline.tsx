type HeroOutlineProps = {
  className?: string;
  compact?: boolean;
};

const outlinePaths = [
  "M397.466 658H306.287V593.661H290.407V658H108.056V593.661H92.1757V658H1V529.321H191.291V593.661H207.171V529.321H397.466V658Z",
  "M332.114 143.014V1H287.821V56.966H254.265V1H144.201V56.966H111.987V1H66.3511V143.014H332.114Z",
  "M41.7458 467.347L3.28949 514.041H395.176L357.636 467.347H41.7458Z",
  "M191.387 156.888L177.489 344.514L177.486 344.517L169.577 452.067H63.1795L95.3734 247.812H131.444L109.978 408.09L125.728 410.044L149.504 232.533H97.7988L109.845 156.888H191.387Z",
  "M287.405 156.888L296.985 215.128L301.495 243.261H245.323V258.541H303.951L335.286 452.067H185.498L192.808 352.697H260.046V337.417H193.934L207.308 156.888H287.405Z",
];

export const HeroOutline = ({
  className,
  compact = false,
}: HeroOutlineProps) => {
  const strokeWidth = compact ? 2.4 : 2;
  const opacity = compact ? 0.7 : 0.5;

  return (
    <svg
      viewBox="0 0 399 659"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <g style={{ opacity }}>
        {outlinePaths.map((path) => (
          <path
            key={path}
            d={path}
            fill="none"
            stroke="#DEDEDE"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ))}
      </g>
    </svg>
  );
};
