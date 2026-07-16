"use client";

import {
  Palette,
  MessageCircle,
  ShieldCheck,
  Banknote,
  LayoutGrid,
} from "lucide-react";

import { useReveal } from "@/lib/use-reveal";
import { cn } from "@/lib/utils";

const DIFFERENTIALS = [
  {
    icon: Palette,
    title: "White label completo",
    description:
      "Status page no SEU domínio, com SUA logo e SUAS cores. Seu cliente não sabe que é terceirizado.",
    highlight: true,
  },
  {
    icon: MessageCircle,
    title: "Alerta no WhatsApp ou Email",
    description:
      "Pode escolher a opção mais viável pra companhia: WhatsApp ou Email. A gente envia o alerta com 3 checks de confirmação.",
  },
  {
    icon: ShieldCheck,
    title: "3 checks antes de qualquer alerta",
    description:
      "Diferencia timeout de erro real de servidor. Você não toma susto às 3h por causa de um blip de 1 segundo.",
  },
  {
    icon: Banknote,
    title: "Pix recorrente, preço em real",
    description:
      "Sem cartão internacional, sem IOF, sem surpresa no fim do mês. Cobra e pronto.",
  },
  {
    icon: LayoutGrid,
    title: "Dashboard multi-cliente desde o dia 1",
    description:
      'Não é "um monitor por vez". É feito pra quem gerencia dezenas de sites sem virar gerente de abas.',
  },
];

export function Differentials() {
  const { ref, revealed } = useReveal<HTMLDivElement>();

  return (
    <section
      id="diferenciais"
      ref={ref}
      className="relative bg-vigia-surface-soft py-20 sm:py-28"
    >
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-vigia-teal">
            Por que VIGIA
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-vigia-bg sm:text-4xl text-balance">
            Feito pra agência, não pra DevOps.
          </h2>
          <p className="mt-4 text-base text-vigia-ink-muted sm:text-lg text-pretty">
            Outros monitors são genéricos — feitos pra time técnico. VIGIA é
            feito pra quem gerencia sites de terceiros e precisa de uma
            ferramenta que não pareça genérica.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {DIFFERENTIALS.map((d, i) => {
            const Icon = d.icon;
            return (
              <div
                key={d.title}
                className={cn(
                  "group relative overflow-hidden rounded-2xl border p-6 transition-all duration-500 sm:p-7",
                  d.highlight
                    ? "border-vigia-teal/30 bg-gradient-to-br from-vigia-teal/8 via-white to-white"
                    : "border-vigia-bg/8 bg-white",
                  "hover:-translate-y-1 hover:shadow-xl hover:border-vigia-teal/30",
                  revealed
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-4"
                )}
                style={{ transitionDelay: revealed ? `${i * 100}ms` : "0ms" }}
              >
                {d.highlight && (
                  <div className="absolute right-4 top-4">
                    <span className="inline-flex items-center gap-1 rounded-full bg-vigia-teal px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                      Top 1
                    </span>
                  </div>
                )}
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-vigia-teal/10 text-vigia-teal ring-1 ring-vigia-teal/20 transition-all group-hover:bg-vigia-teal group-hover:text-white">
                  <Icon className="h-5 w-5" strokeWidth={2.2} />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-vigia-bg">
                  {d.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-vigia-ink-muted sm:text-base">
                  {d.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
