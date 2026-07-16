"use client";

import { useEffect, useState } from "react";
import { Activity } from "lucide-react";

import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToForm = () => {
    const el = document.getElementById("waitlist-hero");
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-white/5 bg-vigia-bg/85 backdrop-blur-md"
          : "bg-transparent"
      )}
    >
      <div className="container flex h-16 items-center justify-between">
        <a
          href="#"
          className="flex items-center gap-2 group"
          aria-label="VIGIA — início"
        >
          <span className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-vigia-teal/15 ring-1 ring-vigia-teal/40">
            <span className="absolute inset-0 rounded-lg bg-vigia-teal/30 animate-pulse-ring" />
            <Activity
              className="relative h-4 w-4 text-vigia-teal"
              strokeWidth={2.5}
            />
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-white">
            VIGIA
          </span>
        </a>

        <nav className="hidden items-center gap-8 text-sm font-medium text-white/70 md:flex">
          <a
            href="#como-funciona"
            className="transition-colors hover:text-white"
          >
            Como funciona
          </a>
          <a
            href="#diferenciais"
            className="transition-colors hover:text-white"
          >
            Diferenciais
          </a>
          <a
            href="#white-label"
            className="transition-colors hover:text-white"
          >
            White label
          </a>
          <a href="#preco" className="transition-colors hover:text-white">
            Preço
          </a>
        </nav>

        <button
          onClick={scrollToForm}
          className="inline-flex h-9 items-center justify-center rounded-full bg-vigia-teal px-4 text-xs font-semibold text-white shadow-md shadow-vigia-teal/20 transition-all hover:bg-vigia-teal-hover hover:shadow-lg hover:shadow-vigia-teal/40 sm:h-10 sm:px-5 sm:text-sm"
        >
          Lista de espera
        </button>
      </div>
    </header>
  );
}
