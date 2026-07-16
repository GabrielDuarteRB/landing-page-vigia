"use client";

import { ArrowRight, Globe } from "lucide-react";

import { useReveal } from "@/lib/use-reveal";
import { cn } from "@/lib/utils";

export function WhiteLabel() {
  const { ref, revealed } = useReveal<HTMLDivElement>();

  return (
    <section
      id="white-label"
      ref={ref}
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
        }}
      />
      <div className="bg-noise absolute inset-0" aria-hidden />

      <div className="container relative">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-vigia-teal">
            White label de verdade
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl md:text-5xl">
            Pra seu cliente, a ferramenta é{" "}
            <span className="text-vigia-teal">sua</span>. Pra você, é{" "}
            <span className="text-vigia-teal">nossa</span>.
          </h2>
          <p className="mt-5 text-base text-white/70 sm:text-lg text-pretty">
            Status page no seu domínio, com sua logo, suas cores, seu tom de
            voz. Você mantém a relação com o cliente, a gente mantém o
            serviço no ar.
          </p>
        </div>

        <div
          className={cn(
            "mt-14 grid items-center gap-10 lg:grid-cols-2 lg:gap-16 transition-all duration-700",
            revealed
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-6"
          )}
        >
          {/* Status page mockup */}
          <div className="relative">
            <div
              aria-hidden
              className="absolute -inset-6 rounded-3xl bg-vigia-teal/20 blur-3xl"
            />
            <div className="relative rounded-2xl border border-white/10 bg-vigia-bg-soft p-1 shadow-2xl shadow-vigia-teal/10">
              {/* "Browser" frame */}
              <div className="flex items-center gap-2 border-b border-white/8 px-4 py-3">
                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                </div>
                <div className="ml-3 flex flex-1 items-center gap-2 rounded-md bg-white/5 px-3 py-1.5 text-xs text-white/50">
                  <Globe className="h-3 w-3" />
                  status.agencia-do-ze.com.br
                </div>
              </div>

              {/* Status page content */}
              <div className="p-5 sm:p-7">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-md bg-gradient-to-br from-vigia-teal to-vigia-teal-hover text-xs font-bold text-white">
                      Z
                    </div>
                    <span className="text-sm font-semibold text-white">
                      Agência do Z
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-vigia-ok/15 px-2.5 py-1 text-xs font-semibold text-vigia-ok">
                    <span className="h-1.5 w-1.5 rounded-full bg-vigia-ok animate-pulse-soft" />
                    Todos os sistemas operacionais
                  </span>
                </div>

                <h3 className="mt-6 font-display text-lg font-semibold text-white">
                  Status dos serviços
                </h3>
                <p className="mt-1 text-xs text-white/50">
                  Atualizado em tempo real · 99.98% uptime (30 dias)
                </p>

                <div className="mt-5 space-y-2.5">
                  {[
                    { name: "Site institucional", time: "47ms", ok: true },
                    { name: "Loja virtual", time: "122ms", ok: true },
                    { name: "API de pagamentos", time: "63ms", ok: true },
                    { name: "Painel do cliente", time: "89ms", ok: true },
                  ].map((s) => (
                    <div
                      key={s.name}
                      className="flex items-center justify-between rounded-lg border border-white/5 bg-white/[0.02] px-3 py-2.5"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="h-2 w-2 rounded-full bg-vigia-ok" />
                        <span className="text-sm text-white/85">{s.name}</span>
                      </div>
                      <span className="text-xs text-white/40">{s.time}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-5 border-t border-white/5 pt-4">
                  <div className="flex items-center justify-between text-[10px] text-white/40">
                    <span>Histórico (30 dias)</span>
                    <div className="flex gap-0.5">
                      {Array.from({ length: 30 }).map((_, i) => (
                        <span
                          key={i}
                          className={cn(
                            "h-6 w-1.5 rounded-sm",
                            i === 23 ? "bg-vigia-slow/70" : "bg-vigia-ok/70"
                          )}
                          title={i === 23 ? "Lentidão detectada" : "OK"}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Texto + WhatsApp mockup */}
          <div className="space-y-8">
            <ul className="space-y-4">
              {[
                "Sua logo, suas cores, sua tipografia",
                "Página de status em tempo real pro cliente",
                "Relatórios mensais com a sua marca",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm text-white/80 sm:text-base"
                >
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-vigia-teal/15 text-vigia-teal">
                    <svg
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      className="h-3 w-3"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.704 5.29a1 1 0 010 1.42l-7.997 8a1 1 0 01-1.414 0l-3.997-4a1 1 0 011.414-1.42L8 12.59l7.29-7.3a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* WhatsApp mockup */}
            <div className="relative">
              <div
                aria-hidden
                className="absolute -inset-4 rounded-3xl bg-vigia-teal/15 blur-2xl"
              />
              <div className="relative rounded-2xl border border-white/10 bg-vigia-bg-soft p-4 shadow-xl">
                <div className="flex items-center gap-2 border-b border-white/8 pb-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-vigia-teal text-xs font-bold text-white">
                    V
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">
                      VIGIA
                    </div>
                    <div className="text-[10px] text-white/50">
                      online · agora
                    </div>
                  </div>
                </div>
                <div className="mt-3 space-y-2">
                  <div className="rounded-2xl rounded-tl-sm bg-white/5 p-3 text-sm text-white/90">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-vigia-down">
                      <span className="h-1.5 w-1.5 rounded-full bg-vigia-down" />
                      ALERTA · cliente-acme.com.br
                    </div>
                    <p className="mt-1 text-white/80">
                      Site fora do ar há 3 minutos (3 checks consecutivos com
                      erro 503).
                    </p>
                    <p className="mt-1 text-[10px] text-white/40">
                      14:32 · VIGIA
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <a
              href="#waitlist-hero"
              className="inline-flex items-center gap-2 text-sm font-semibold text-vigia-teal transition-colors hover:text-vigia-teal-hover"
            >
              Quero testar isso na minha agência
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
