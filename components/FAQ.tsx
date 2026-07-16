"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ_ITEMS = [
  {
    q: "Preciso instalar algo no servidor do meu cliente?",
    a: "Não. O VIGIA é um check externo, a gente faz requisições HTTP de fora, igual um usuário real acessando. Não precisa instalar agente, não precisa liberar porta, não precisa tocar em firewall. Em 5 minutos o site do seu cliente está sendo monitorado.",
  },
  {
    q: "Quantos sites eu posso monitorar?",
    a: "Estamos formulando os planos com base no feedback dos primeiros usuários. Mas não se preocupe: você vai poder monitorar todos os sites que quiser, e a gente vai te avisar se chegar perto do limite do plano escolhido.",
  },
  {
    q: "Como funciona o Pix recorrente?",
    a: "A cobrança é mensal via Pix Automático, gerenciada direto pelo seu banco — você recebe a notificação, autoriza uma vez, e todo mês cai automático. Sem cartão internacional, sem IOF, sem surpresas. Cancela quando quiser, sem multa.",
  },
  {
    q: "Como meu cliente acessa a status page?",
    a: "Você define a URL (ex: status.suaagencia.com.br) via um CNAME no DNS, coloca sua logo, escolhe as cores e o tom de voz. Quando o cliente acessa esse endereço, a página carrega direto ali mostrando 'Agência X' no header, não 'VIGIA'. Pra ele, a ferramenta parece 100% nativa do seu serviço.",
  },
  {
    q: "E se a internet do meu cliente cair? VIGIA vai me avisar?",
    a: "Vai, sim. A gente checa de várias regiões geográficas e só dispara alerta se múltiplos checks confirmarem o problema. Se for um blip de 1 segundo, você nem fica sabendo — a gente só avisa se for queda real e persistente.",
  },
];

export function FAQ() {
  return (
    <section className="relative bg-vigia-surface-soft py-20 sm:py-28">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-vigia-teal">
            Perguntas frequentes
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-vigia-bg sm:text-4xl text-balance">
            Respostas diretas, sem juridiquês.
          </h2>
        </div>

        <div className="mx-auto mt-12 max-w-2xl">
          <Accordion type="single" collapsible className="w-full">
            {FAQ_ITEMS.map((item, i) => (
              <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger>{item.q}</AccordionTrigger>
                <AccordionContent>{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <p className="mx-auto mt-8 max-w-md text-center text-sm text-vigia-ink-muted">
          Mais alguma dúvida?{" "}
          <a
            href="mailto:ola@vigia.app"
            className="font-semibold text-vigia-teal underline-offset-4 hover:underline"
          >
            Manda no email
          </a>
          .
        </p>
      </div>
    </section>
  );
}
