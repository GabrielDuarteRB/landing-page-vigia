import { Activity } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-vigia-bg/8 bg-vigia-surface-soft">
      <div className="container py-12">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <a
              href="#"
              className="flex items-center gap-2"
              aria-label="VIGIA — início"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-vigia-teal/15 ring-1 ring-vigia-teal/40">
                <Activity
                  className="h-4 w-4 text-vigia-teal"
                  strokeWidth={2.5}
                />
              </span>
              <span className="font-display text-base font-bold tracking-tight text-vigia-bg">
                VIGIA
              </span>
            </a>
            <p className="mt-3 max-w-xs text-sm text-vigia-ink-muted">
              Monitor de uptime pra agências web no Brasil. Alerta no WhatsApp,
              white label completo, preço em real.
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-vigia-bg">
              Produto
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-vigia-ink-muted">
              <li>
                <a
                  href="#como-funciona"
                  className="transition-colors hover:text-vigia-teal"
                >
                  Como funciona
                </a>
              </li>
              <li>
                <a
                  href="#diferenciais"
                  className="transition-colors hover:text-vigia-teal"
                >
                  Diferenciais
                </a>
              </li>
              <li>
                <a
                  href="#preco"
                  className="transition-colors hover:text-vigia-teal"
                >
                  Preço de fundador
                </a>
              </li>
              <li>
                <a
                  href="#white-label"
                  className="transition-colors hover:text-vigia-teal"
                >
                  White label
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-vigia-bg">
              Contato
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-vigia-ink-muted">
              <li>
                <a
                  href="mailto:ola@vigia.app"
                  className="transition-colors hover:text-vigia-teal"
                >
                  ola@vigia.app
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/vigia.app"
                  className="transition-colors hover:text-vigia-teal"
                  target="_blank"
                  rel="noreferrer"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="https://linkedin.com/company/vigia"
                  className="transition-colors hover:text-vigia-teal"
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-vigia-bg/8 pt-6 text-xs text-vigia-ink-muted sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} VIGIA. Feito no Brasil.</p>
          <div className="flex gap-5">
            <a
              href="/privacidade"
              className="transition-colors hover:text-vigia-teal"
            >
              Privacidade
            </a>
            <a
              href="/termos"
              className="transition-colors hover:text-vigia-teal"
            >
              Termos
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
