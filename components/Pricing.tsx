"use client";

import { useState } from "react";
import { Tag, Sparkles } from "lucide-react";

import { WaitlistForm } from "@/components/WaitlistForm";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const BENEFITS = [
  "Acesso antecipado antes do lançamento público",
  "Onboarding 1:1 com o time de VIGIA"
];

export function Pricing() {
  const [selectedRange, setSelectedRange] = useState<string | undefined>();

  return (
    <section
      id="preco"
      className="relative overflow-hidden bg-vigia-bg py-20 text-white sm:py-28"
    >
      <div className="absolute inset-0 bg-glow-teal" aria-hidden />
      <div
        className="absolute inset-0 opacity-[0.05]"
        aria-hidden
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage:
            "radial-gradient(ellipse 60% 50% at 50% 50%, black 20%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 60% 50% at 50% 50%, black 20%, transparent 75%)",
        }}
      />
      <div className="bg-noise absolute inset-0" aria-hidden />

      <div className="container relative">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-vigia-teal">
            Preço de fundador
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl md:text-5xl">
            Quanto você pagaria por 1 site monitorado por mês?
          </h2>
        </div>

        <Card className="mx-auto mt-12 max-w-2xl border-vigia-teal/20 bg-white/95 backdrop-blur">
          <div className="p-6 sm:p-8">
            <div className="mb-6 flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-vigia-teal/15 text-vigia-teal">
                <Tag className="h-4 w-4" strokeWidth={2.5} />
              </span>
              <h3 className="font-display text-lg font-semibold text-vigia-bg">
                Pesquisa de preço + lista de espera
              </h3>
            </div>

            <ul className="mb-6 space-y-2.5">
              {BENEFITS.map((b) => (
                <li
                  key={b}
                  className="flex items-start gap-2.5 text-sm text-vigia-bg/80 sm:text-base"
                >
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-vigia-teal" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <div className="rounded-xl border border-vigia-bg/8 bg-vigia-surface-soft p-4 sm:p-5">
              <WaitlistForm
                source="pricing"
                showPriceQuestion
                priceRange={selectedRange}
                onPriceRangeChange={setSelectedRange}
                ctaText="Quero meu desconto de fundador"
                compact
              />
            </div>

            <p className="mt-4 text-center text-xs text-vigia-ink-muted">
              Pesquisa anônima. Seu WhatsApp só é usado pra avisar quando
              liberarmos o acesso.
            </p>
          </div>
        </Card>

        <p
          className={cn(
            "mt-8 text-center text-xs text-white/50",
            "sm:text-sm"
          )}
        >
          Cobrança via Pix recorrente. Sem fidelidade, cancela quando quiser.
        </p>
      </div>
    </section>
  );
}
