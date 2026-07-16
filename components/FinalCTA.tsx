"use client";

import { ArrowRight, Clock, Sparkles, Users } from "lucide-react";

import { WaitlistForm } from "@/components/WaitlistForm";

export function FinalCTA() {
  return (
    <section
      id="final-cta"
      className="relative overflow-hidden bg-vigia-bg py-20 text-white sm:py-28"
    >
      <div className="absolute inset-0 bg-glow-teal" aria-hidden />
      <div
        className="absolute inset-0 opacity-[0.06]"
        aria-hidden
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      <div className="bg-noise absolute inset-0" aria-hidden />

      <div className="container relative">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-vigia-teal/30 bg-vigia-teal/10 px-3 py-1.5 text-xs font-semibold text-vigia-teal">
            <Sparkles className="h-3.5 w-3.5" />
            Vagas de fundador limitadas
          </div>

          <h2 className="mt-6 font-display text-3xl font-bold tracking-tight text-balance sm:text-5xl md:text-6xl">
            Seja uma das primeiras{" "}
            <span className="text-vigia-teal">50 agências</span> a usar o VIGIA.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base text-white/70 sm:text-lg text-pretty">
            Acesso antecipado com 40% off travado por 6 meses,
            3 meses de acompanhamento próximo comigo pra moldar o produto, e você é avisado antes do cliente perceber que o site caiu
            não depois que ele ligou reclamando.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-2xl">
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-sm sm:p-8">
            <WaitlistForm source="final" ctaText="Garantir minha vaga" />
          </div>
        </div>

        <div className="mx-auto mt-10 grid max-w-2xl grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-3">
          {[
            { icon: Clock, label: "Resposta em até 24h" },
            { icon: Users, label: "Onboarding 1:1" },
            { icon: Sparkles, label: "40% off" },
          ].map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center justify-center gap-2 rounded-xl border border-white/8 bg-white/[0.02] py-3 text-sm text-white/70"
            >
              <Icon className="h-4 w-4 text-vigia-teal" />
              {label}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="#waitlist-hero"
            className="inline-flex items-center gap-2 text-sm font-semibold text-white/80 transition-colors hover:text-vigia-teal"
          >
            Voltar ao topo
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
