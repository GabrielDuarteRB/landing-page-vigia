# VIGIA — Landing Page

Landing page de validação para o VIGIA, monitor de uptime para agências web no Brasil. Foco em captura de leads para lista de espera + pesquisa de preço (price research).

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS + ShadCN UI (customizado)
- Sora (Google Fonts) — display + body
- Zero JS desnecessário — CSS animations + IntersectionObserver
- Webhook via Google Apps Script → Google Sheets

## Estrutura

```
vigia/
├── app/
│   ├── layout.tsx          # Metadata SEO + JSON-LD Organization
│   ├── page.tsx            # Composição das seções
│   └── globals.css         # Design system (CSS variables + tokens)
├── components/
│   ├── ui/                 # ShadCN customizado
│   ├── Header.tsx          # Logo sticky + CTA
│   ├── Hero.tsx            # H1 + form + status bar animada
│   ├── HowItWorks.tsx      # 3 passos
│   ├── Differentials.tsx   # 5 cards (white label em destaque)
│   ├── WhiteLabel.tsx      # Mockup status page + WhatsApp alert
│   ├── Testimonials.tsx    # 3 placeholders
│   ├── Pricing.tsx         # Questionário de preço + form
│   ├── FAQ.tsx             # 5 perguntas em accordion
│   ├── FinalCTA.tsx        # CTA final com vagas limitadas
│   ├── Footer.tsx          # Multi-coluna
│   └── WaitlistForm.tsx    # Form reutilizável (3 instâncias)
├── lib/
│   ├── utils.ts            # cn() helper
│   └── webhook.ts          # submitWaitlist + validação WhatsApp BR
├── scripts/
│   └── apps-script-webhook.gs   # Snippet do Google Apps Script
└── public/
    ├── favicon.svg
    └── og-image.png        # 1200x630, gerado de og-image.svg
```

## Setup

```bash
npm install
cp .env.example .env.local
# preencha NEXT_PUBLIC_WAITLIST_WEBHOOK_URL
npm run dev
```

## Configurando o webhook (Google Sheets)

1. Crie uma planilha nova no Google Sheets com colunas (NESTA ORDEM):
   `timestamp | nome | email | whatsapp | price_range | source | user_agent | referrer`
2. Abra **Extensões → Apps Script**
3. Cole o conteúdo de `scripts/apps-script-webhook.gs` no editor
4. **Implantar → Nova implantação → App da Web**
   - Executar como: **Eu**
   - Acesso: **Qualquer pessoa**
5. Copie a URL `/exec` e coloque em `.env.local` como `NEXT_PUBLIC_WAITLIST_WEBHOOK_URL`
6. Pronto — cada submit do form vira uma nova linha na planilha

> O form da LP tem dois campos separados — **Email** e **WhatsApp**.
> Pelo menos um é obrigatório: o usuário pode preencher só o email,
> só o WhatsApp, ou os dois. Na planilha, cada coluna é independente:
> a linha fica com `email` preenchido, `whatsapp` preenchido, ou os dois.
> O campo `source` indica de qual seção o lead veio: `hero`, `pricing` ou `final`.

## Design system

Cores e tokens definidos em `app/globals.css` (CSS variables) e `tailwind.config.ts` (extend).

- **Background primário:** `#0F1729` (azul petróleo) — hero, header, white label
- **Background claro:** `#F8FAFC` (cinza claro) — seções alternadas
- **Accent:** `#14B8A6` (teal) — CTAs, links, destaques
- **Status:** verde `#22C55E` / vermelho `#EF4444` / âmbar `#F59E0B`
- **Texto principal:** `#0F1729` sobre claro, `#FFFFFF` sobre escuro
- **Fonte:** Sora (pesos 300-800) via `next/font/google`

## Seções da LP

1. **Hero** — dor + promessa + CTA âncora (rola até #preco) + status bar animada
2. **Como funciona** — 3 passos
3. **Diferenciais** — 5 cards (white label em destaque com badge "Top 1")
4. **White label** — mockup de status page + alerta WhatsApp
5. **Depoimentos** — 3 placeholders para beta testers
6. **Preço** — questionário de 7 faixas + form com desconto de fundador (`#preco`)
7. **FAQ** — 5 perguntas com accordion
8. **CTA final** — vagas limitadas (50 agências) + form (último ponto de conversão)
9. **Footer** — contato + redes sociais

## CTAs (todos apontam para o mesmo objetivo: o form de #preco)

- Header / Hero / nav links: link âncora `#preco` (CSS `scroll-behavior: smooth`)
- Pricing (formulário principal): "Quero meu desconto de fundador"
- FinalCTA (formulário secundário, no fim da página): "Garantir minha vaga"

Todos os links de CTA usam navegação por âncora nativa — zero JavaScript,
melhor performance e acessibilidade. O `scroll-margin-top: 5rem` no CSS
compensa o header fixo.

## Validação pós-implantação

- [ ] Lighthouse mobile ≥ 95 em todas as categorias
- [ ] Form em `#preco` e `#final-cta` aceita email e/ou WhatsApp
- [ ] Submit com ambos os campos vazios é bloqueado com erro claro
- [ ] Submit com só email válido funciona
- [ ] Submit com só WhatsApp válido funciona
- [ ] Submit com ambos válidos funciona
- [ ] Submit com campo inválido mostra erro inline no campo errado
- [ ] Planilha recebe linhas com `email` e/ou `whatsapp` preenchido
- [ ] Coluna `source` corretamente preenchida (`hero` / `pricing` / `final`)
- [ ] Coluna `price_range` preenchida quando vier da seção de preço
- [ ] Scroll do CTA do hero (e do header) rola suave até `#preco` com offset do header
- [ ] Responsivo em 360px, 768px e 1280px
- [ ] Acessibilidade: navegação por teclado, labels associados
