import Link from "next/link";
import type { ComponentProps } from "react";

type Item = {
  label: string;
  href: string;
  target?: string;
  rel?: string;
};

const items: Array<Item> = [
  {
    label: "Artigos",
    href: "/articles",
  },
  {
    label: "Sobre",
    href: "/about",
  },
  {
    label: "Canal",
    href: "https://youtube.com/",
    rel: "noreferrer noopener",
    target: "_blank",
  },
  {
    label: "Contato",
    href: "/contact-me",
  },
];

type NavbarItemsProps = {
  className?: string;
  linkClassName?: string;
  onItemClick?: ComponentProps<"a">["onClick"];
};

export const NavbarItems = ({
  className,
  linkClassName,
  onItemClick,
}: NavbarItemsProps) => {
  return (
    <div
      className={[
        "flex h-fit items-center justify-center gap-3 md:gap-8",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          rel={item.rel}
          target={item.target}
          onClick={onItemClick}
          className={[
            "flex h-fit w-fit items-center justify-center rounded-lg hover:ring ring-border px-4 py-2 text-xl font-thin md:font-nromal md:text-base text-foreground transition-all ease-in-out duration-200 hover:bg-hover-button",
            linkClassName,
          ]
            .filter(Boolean)
            .join(" ")}
        >
          {item.label}
        </Link>
      ))}
    </div>
  );
};
