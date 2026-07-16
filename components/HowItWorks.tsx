"use client";

import { Search, Settings, Bell } from "lucide-react";

import { useReveal } from "@/lib/use-reveal";
import { cn } from "@/lib/utils";

const STEPS = [
  {
    n: "01",
    icon: Search,
    title: "Cadastre os sites dos seus clientes",
    description:
      "Domínio, intervalo mínimo de 5 minutos, regiões de checagem. Sem instalar nada no servidor do cliente.",
  },
  {
    n: "02",
    icon: Settings,
    title: "A gente configura em até 24h",
    description:
      "White label com sua marca, status page, alertas no seu WhatsApp. Você só valida.",
  },
  {
    n: "03",
    icon: Bell,
    title: "Receba alertas no WhatsApp",
    description:
      "Notificação com 3 checks de confirmação. Sabe a hora que cai, sabe a hora que volta, sem pânico desnecessário.",
  },
];

export function HowItWorks() {
  const { ref, revealed } = useReveal<HTMLDivElement>();

  return (
    <section
      id="como-funciona"
      ref={ref}
      className="relative bg-vigia-surface py-20 sm:py-28"
    >
      <div className="absolute inset-0 bg-dot-grid opacity-60" aria-hidden />
      <div className="container relative">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-vigia-teal">
            Como funciona
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-vigia-bg sm:text-4xl text-balance">
            Três passos. Em menos de um café.
          </h2>
          <p className="mt-4 text-base text-vigia-ink-muted sm:text-lg text-pretty">
            Sem painel complicado, sem JSON de configuração, sem DevOps
            terceirizado. Você cadastra e a gente opera.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3 md:gap-5">
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            return (
              <div
                key={s.n}
                className={cn(
                  "group relative overflow-hidden rounded-2xl border border-vigia-bg/8 bg-white p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:border-vigia-teal/30 sm:p-8",
                  revealed
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-4"
                )}
                style={{ transitionDelay: revealed ? `${i * 120}ms` : "0ms" }}
              >
                <div
                  aria-hidden
                  className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-vigia-teal/5 transition-transform duration-500 group-hover:scale-150"
                />
                <div className="flex items-start justify-between">
                  <span className="font-display text-5xl font-bold text-vigia-bg/8">
                    {s.n}
                  </span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-vigia-teal/10 text-vigia-teal ring-1 ring-vigia-teal/20">
                    <Icon className="h-5 w-5" strokeWidth={2.2} />
                  </span>
                </div>
                <h3 className="mt-6 font-display text-lg font-semibold text-vigia-bg sm:text-xl">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-vigia-ink-muted sm:text-base">
                  {s.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
