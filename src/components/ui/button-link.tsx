import Link from "next/link";
import type { ReactNode } from "react";

type ButtonLinkVariant = "primary" | "secondary";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: ButtonLinkVariant;
  className?: string;
  rel?: string;
  target?: string;
};

const variantClassName: Record<ButtonLinkVariant, string> = {
  primary: "bg-foreground text-background hover:bg-foreground/90",
  secondary:
    "bg-transparent text-foreground ring ring-border hover:bg-hover-button",
};

export const ButtonLink = ({
  href,
  children,
  variant = "primary",
  className,
  rel,
  target,
}: ButtonLinkProps) => {
  return (
    <Link
      href={href}
      rel={rel}
      target={target}
      className={[
        "group flex min-h-14 items-center justify-center gap-3 rounded-xl px-6 text-base font-medium transition-colors duration-200",
        variantClassName[variant],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </Link>
  );
};
