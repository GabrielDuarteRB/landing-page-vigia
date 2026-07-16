"use client";

//import { Quote } from "lucide-react";

//import { cn } from "@/lib/utils";

//const TESTIMONIALS = [
//  {
//    quote:
//      "Antes eu só ficava sabendo que o site caiu quando o cliente mandava mensagem. Agora recebo no WhatsApp antes dele perceber.",
//    name: "[Beta tester #1]",
//    role: "Agência de 12 clientes · São Paulo",
//    initial: "B",
//  },
//  {
//    quote:
//      "O cliente vê a status page com a nossa marca. Ele acha que é uma ferramenta que a gente desenvolveu. Não tem preço.",
//    name: "[Beta tester #2]",
//    role: "Desenvolvimento sob medida · Curitiba",
//    initial: "B",
//  },
//  {
//    quote:
//      "O lance dos 3 checks é o que me ganhou. UptimeRobot me acordou às 4h por causa de um blip de meio segundo. Aqui isso não acontece.",
//    name: "[Beta tester #3]",
//    role: "Agência de e-commerce · Recife",
//    initial: "B",
//  },
//];

export function Testimonials() {
  return (
    <section className="relative bg-vigia-surface py-20 sm:py-28">
      <div className="absolute inset-0 bg-dot-grid opacity-50" aria-hidden />
      <div className="container relative">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-vigia-teal">
            Quem tá testando
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-vigia-bg sm:text-4xl text-balance">
            Agências que pararam de receber ligação de cliente às 17h58.
          </h2>
          {/* <p className="mt-4 text-sm text-vigia-ink-muted sm:text-base">
            Em breve: depoimentos reais dos primeiros usuários. Por enquanto,
            o espaço é dos fundadores do beta.
          </p> */}
        </div>

        {/* <div className="mt-12 grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <figure
              key={i}
              className={cn(
                "group relative flex h-full flex-col rounded-2xl border border-vigia-bg/8 bg-white p-6 transition-all duration-300 sm:p-7",
                "hover:-translate-y-1 hover:shadow-xl hover:border-vigia-teal/30"
              )}
            >
              <Quote
                aria-hidden
                className="h-7 w-7 text-vigia-teal/30 transition-colors group-hover:text-vigia-teal/60"
              />
              <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-vigia-bg/85 sm:text-base">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-vigia-bg/8 pt-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-vigia-teal to-vigia-teal-hover text-sm font-bold text-white">
                  {t.initial}
                </div>
                <div>
                  <div className="text-sm font-semibold text-vigia-bg">
                    {t.name}
                  </div>
                  <div className="text-xs text-vigia-ink-muted">{t.role}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div> */}
      </div>
    </section>
  );
}
