import { Activity, ArrowLeft } from "lucide-react";
import Link from "next/link";

interface LegalPageProps {
  title: string;
  updatedAt: string;
  children: React.ReactNode;
}

export function LegalPage({ title, updatedAt, children }: LegalPageProps) {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="container flex h-16 items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2"
            aria-label="VIGIA — início"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-vigia-teal/15 ring-1 ring-vigia-teal/40">
              <Activity className="h-4 w-4 text-vigia-teal" strokeWidth={2.5} />
            </span>
            <span className="font-display text-base font-bold tracking-tight text-vigia-bg">
              VIGIA
            </span>
          </Link>
          <Link
            href="/"
            className="flex items-center gap-1.5 text-sm text-vigia-ink-muted transition-colors hover:text-vigia-teal"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Voltar
          </Link>
        </div>
      </header>

      <main className="container py-12 md:py-16">
        <article className="prose prose-slate mx-auto max-w-3xl">
          <h1 className="font-display text-3xl font-bold tracking-tight text-vigia-bg md:text-4xl">
            {title}
          </h1>
          <p className="text-sm text-vigia-ink-muted">
            Última atualização: {updatedAt}
          </p>
          <hr className="border-border" />
          <div className="space-y-6 text-vigia-ink [&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:tracking-tight [&_h2]:text-vigia-bg [&_h3]:mt-6 [&_h3]:font-display [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-vigia-bg [&_p]:leading-relaxed [&_p]:text-vigia-ink/85 [&_strong]:font-semibold [&_strong]:text-vigia-bg [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5 [&_li]:leading-relaxed [&_li]:text-vigia-ink/85 [&_hr]:my-8 [&_hr]:border-border">
            {children}
          </div>
        </article>
      </main>

      <footer className="border-t border-border bg-vigia-surface-soft">
        <div className="container py-8 text-center text-xs text-vigia-ink-muted">
          © {new Date().getFullYear()} VIGIA. Feito no Brasil.
        </div>
      </footer>
    </div>
  );
}
