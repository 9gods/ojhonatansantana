"use client";

import { ListIcon, XIcon } from "@phosphor-icons/react";
import type { ReactNode } from "react";
import { useState } from "react";

import { NavbarItems } from "@/components/navbar/navbar-items";
import { NavbarLogo } from "@/components/navbar/navbar-logo";

export const NavbarContainer = ({ children }: { children?: ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="flex min-w-full flex-col border-b border-border bg-nav px-8 py-4 md:flex-row md:items-center md:justify-between md:px-16 md:py-5 2xl:px-32">
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          aria-expanded={isOpen}
          aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
          className="flex size-10 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-hover-button md:hidden"
          onClick={() => setIsOpen((current) => !current)}
        >
          {isOpen ? (
            <XIcon size={32} weight="light" />
          ) : (
            <ListIcon size={32} weight="light" />
          )}
        </button>

        <div className="flex items-center ml-auto md:ml-0">
          <NavbarLogo />
          <div className="hidden md:flex pl-8 gap-4 items-end leading-0">
            <h1 className="font-bold leading-0 text-2xl">Jhonatan Santana</h1>
            <p className="leading-0">•</p>
            <p className="font-light text-xl leading-0 translate-y-0.5">
              MENTE ATIVA
            </p>
          </div>
        </div>
      </div>

      <div className="hidden md:flex md:items-center md:justify-end">
        <NavbarItems className="flex-row" />
      </div>

      <div
        aria-hidden={!isOpen}
        className={[
          "grid overflow-hidden transition-all duration-300 ease-out md:hidden",
          isOpen
            ? "grid-rows-[1fr] pt-3 opacity-100"
            : "grid-rows-[0fr] pt-0 opacity-0",
        ].join(" ")}
      >
        <div className="min-h-0">
          <NavbarItems
            className={[
              "w-full flex-col items-stretch gap-2 transition-all duration-300 ease-out",
              isOpen ? "translate-y-0" : "-translate-y-3",
            ].join(" ")}
            linkClassName="w-full justify-start px-0 py-3 text-left text-3xl font-medium ring-0 hover:bg-transparent hover:ring-0"
            onItemClick={() => setIsOpen(false)}
          />
        </div>
      </div>

      {children}
    </nav>
  );
};
