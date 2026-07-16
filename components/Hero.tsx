"use client";

import { useEffect, useState } from "react";
import { Activity, ArrowRight, ShieldCheck, Zap, Users } from "lucide-react";

import { Badge } from "@/components/ui/badge";

function useCountUp(target: number, duration = 1200) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);
  return value;
}

export function Hero() {
  const count = useCountUp(127, 1600);

  return (
    <section
      id="waitlist-hero"
      className="relative isolate overflow-hidden bg-vigia-bg text-white"
    >
      {/* Camadas de fundo */}
      <div className="absolute inset-0 bg-glow-teal" aria-hidden />
      <div
        className="absolute inset-0 opacity-[0.07]"
        aria-hidden
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage:
            "radial-gradient(ellipse 70% 60% at 50% 30%, black 30%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 60% at 50% 30%, black 30%, transparent 80%)",
        }}
      />
      <div className="bg-noise absolute inset-0" aria-hidden />

      <div className="container relative pt-28 pb-20 sm:pt-36 sm:pb-28">
        <div className="mx-auto max-w-3xl text-center">
          <Badge
            variant="secondary"
            className="mx-auto inline-flex animate-fade-in"
            style={{ animationDelay: "0ms" }}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-vigia-teal opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-vigia-teal" />
            </span>
            Lista de espera aberta · Lançamento em breve
          </Badge>

          <h1
            className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight text-balance sm:text-6xl md:text-7xl animate-fade-up"
            style={{ animationDelay: "80ms" }}
          >
            Seu cliente descobriu que{" "}
            <span className="relative inline-block">
              <span className="relative z-10 text-vigia-teal">o site caiu</span>
              <span
                aria-hidden
                className="absolute inset-x-0 bottom-1 h-3 bg-vigia-teal/15 sm:h-4"
              />
            </span>{" "}
            antes de você?
          </h1>

          <p
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/70 text-pretty sm:text-lg animate-fade-up"
            style={{ animationDelay: "200ms" }}
          >
            VIGIA monitora os sites dos seus clientes em ciclos de{" "}
            <strong className="font-semibold text-white">5 minutos</strong> e te
            avisa no <strong className="font-semibold text-white">WhatsApp</strong>{" "}
            antes que qualquer um perceba — com{" "}
            <strong className="font-semibold text-white">3 checks de confirmação</strong>{" "}
            pra você não receber alarme falso às 3h da manhã.
          </p>

          <div
            className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center animate-fade-up"
            style={{ animationDelay: "320ms" }}
          >
            <a
              href="#preco"
              className="group inline-flex h-14 w-full items-center justify-center gap-2 rounded-full bg-vigia-teal px-8 text-base font-semibold text-white shadow-lg shadow-vigia-teal/25 transition-all duration-300 hover:bg-vigia-teal-hover hover:shadow-xl hover:shadow-vigia-teal/45 hover:-translate-y-0.5 sm:w-auto sm:text-lg"
            >
              Entrar na lista de espera
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#como-funciona"
              className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 text-base font-semibold text-white/85 backdrop-blur-sm transition-all hover:border-white/30 hover:bg-white/10 sm:w-auto"
            >
              Ver como funciona
            </a>
          </div>

          <div
            className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs text-white/60 animate-fade-up"
            style={{ animationDelay: "460ms" }}
          >
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-vigia-teal" />
              Sem cartão de crédito
            </div>
            <div className="flex items-center gap-1.5">
              <Zap className="h-3.5 w-3.5 text-vigia-teal" />
              Acesso antecipado vitalício pra fundadores
            </div>
            <div className="flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5 text-vigia-teal" />
              <span>
                <strong className="font-semibold text-white">{count}</strong>{" "}
                agências já na lista
              </span>
            </div>
          </div>
        </div>

        {/* Linha de "monitores ativos" com bolinhas pulsando */}
        <div
          className="mx-auto mt-16 max-w-4xl animate-fade-up"
          style={{ animationDelay: "600ms" }}
          aria-hidden
        >
          <div className="rounded-2xl border border-white/8 bg-vigia-bg-soft/40 p-4 backdrop-blur-sm">
            <div className="flex items-center gap-3 border-b border-white/5 pb-3">
              <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-white/50">
                <Activity className="h-3.5 w-3.5" />
                Monitores ativos · agora
              </div>
              <div className="ml-auto flex items-center gap-1.5 text-xs text-vigia-ok">
                <span className="h-1.5 w-1.5 rounded-full bg-vigia-ok animate-pulse-soft" />
                tudo no ar
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 pt-3 sm:grid-cols-4">
              {[
                { name: "cliente-a.com.br", time: "47ms" },
                { name: "loja-b.com.br", time: "122ms" },
                { name: "agencia-x.app", time: "63ms" },
                { name: "site-do-joao.dev", time: "89ms" },
              ].map((m) => (
                <div
                  key={m.name}
                  className="flex items-center justify-between rounded-lg bg-white/[0.02] px-3 py-2 text-xs"
                >
                  <span className="flex items-center gap-2 text-white/80">
                    <span className="h-1.5 w-1.5 rounded-full bg-vigia-ok animate-pulse-soft" />
                    {m.name}
                  </span>
                  <span className="text-white/40">{m.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Onda de transição para próxima seção */}
      <svg
        className="absolute bottom-0 left-0 right-0 w-full text-vigia-surface"
        viewBox="0 0 1440 80"
        fill="currentColor"
        preserveAspectRatio="none"
        aria-hidden
        style={{ height: "clamp(40px, 6vw, 80px)" }}
      >
        <path d="M0,32 C320,80 720,0 1440,48 L1440,80 L0,80 Z" />
      </svg>
    </section>
  );
}
