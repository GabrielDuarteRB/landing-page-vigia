"use client";

import { useId, useState } from "react";
import { Check, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  formatWhatsapp,
  isValidEmail,
  isValidWhatsapp,
  normalizeWhatsapp,
  submitWaitlist,
  type WaitlistSource,
} from "@/lib/webhook";
import { cn } from "@/lib/utils";

interface WaitlistFormProps {
  source: WaitlistSource;
  priceRange?: string;
  onPriceRangeChange?: (value: string) => void;
  showPriceQuestion?: boolean;
  ctaText?: string;
  className?: string;
  compact?: boolean;
}

const PRICE_OPTIONS: { value: string; label: string }[] = [
  { value: "9.99-19.99", label: "R$ 9,99 – R$ 19,99" },
  { value: "19.99", label: "R$ 19,99" },
  { value: "29.99", label: "R$ 29,99" },
  { value: "39.99", label: "R$ 39,99" },
  { value: "49.99", label: "R$ 49,99" },
  { value: "59.99", label: "R$ 59,99" },
  { value: "69.99", label: "R$ 69,99" },
];

/**
 * Detecta o tipo de contato digitado:
 * - contém "@" → email
 * - contém qualquer dígito → WhatsApp
 * - caso contrário, desconhecido (texto livre)
 */
function detectContactType(
  value: string
): "email" | "whatsapp" | "unknown" {
  if (value.includes("@")) return "email";
  if (/\d/.test(value)) return "whatsapp";
  return "unknown";
}

export function WaitlistForm({
  source,
  priceRange,
  onPriceRangeChange,
  showPriceQuestion = false,
  ctaText = "Entrar na lista de espera",
  className,
  compact = false,
}: WaitlistFormProps) {
  const nomeId = useId();
  const contatoId = useId();

  const [nome, setNome] = useState("");
  const [contato, setContato] = useState("");
  const [selectedRange, setSelectedRange] = useState<string | undefined>(
    priceRange
  );
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [contatoError, setContatoError] = useState("");

  const handleContatoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    const type = detectContactType(raw);

    if (type === "whatsapp") {
      setContato(formatWhatsapp(raw));
    } else {
      setContato(raw);
    }

    if (contatoError) setContatoError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (nome.trim().length < 2) {
      setErrorMsg("Coloca teu nome aí.");
      return;
    }

    const trimmedContato = contato.trim();
    if (trimmedContato.length === 0) {
      setContatoError("Coloca teu email ou WhatsApp.");
      setErrorMsg("");
      return;
    }

    const type = detectContactType(trimmedContato);
    if (type === "email" && !isValidEmail(trimmedContato)) {
      setContatoError("Esse email não parece válido. Dá uma olhada?");
      setErrorMsg("");
      return;
    }
    if (type === "whatsapp" && !isValidWhatsapp(trimmedContato)) {
      setContatoError("Esse WhatsApp não tá completo. Ex: (11) 91234-5678");
      setErrorMsg("");
      return;
    }
    if (type === "unknown") {
      setContatoError(
        "Coloca um email ou WhatsApp válido. Ex: voce@email.com ou (11) 91234-5678"
      );
      setErrorMsg("");
      return;
    }

    if (showPriceQuestion && !selectedRange) {
      setErrorMsg("Escolhe uma faixa de preço pra continuar.");
      return;
    }

    setErrorMsg("");
    setContatoError("");
    setStatus("loading");

    const result = await submitWaitlist({
      nome,
      email: type === "email" ? trimmedContato : "",
      whatsapp:
        type === "whatsapp" ? normalizeWhatsapp(trimmedContato) : "",
      price_range: selectedRange,
      source,
    });

    if (result.ok) {
      setStatus("success");
    } else {
      setStatus("error");
      setErrorMsg(result.message);
    }
  };

  if (status === "success") {
    return (
      <div
        className={cn(
          "rounded-2xl border border-vigia-teal/30 bg-vigia-teal/5 p-6 text-center",
          className
        )}
      >
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-vigia-teal text-white">
          <Check className="h-6 w-6" strokeWidth={3} />
        </div>
        <h3 className="mt-4 font-display text-lg font-semibold text-vigia-bg">
          Você tá na lista.
        </h3>
        <p className="mt-2 text-sm text-vigia-ink-muted">
          Te mando mensagem quando liberarmos o acesso antecipado. Acompanha
          por lá — é onde a gente se fala.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn("space-y-4", className)}
      noValidate
    >
      {showPriceQuestion && (
        <fieldset className="space-y-3">
          <legend className="text-sm font-semibold text-vigia-bg">
            Quanto você pagaria por 1 site monitorado por mês?
          </legend>
          <p className="text-xs text-vigia-ink-muted -mt-1">
            Sua resposta vira desconto de fundador, sem letras miúdas.
          </p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
            {PRICE_OPTIONS.map((opt) => {
              const active = selectedRange === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => {
                    setSelectedRange(opt.value);
                    onPriceRangeChange?.(opt.value);
                  }}
                  className={cn(
                    "rounded-xl border px-3 py-2.5 text-sm font-medium transition-all",
                    active
                      ? "border-vigia-teal bg-vigia-teal/10 text-vigia-teal shadow-sm"
                      : "border-vigia-bg/15 bg-white text-vigia-bg hover:border-vigia-teal/40 hover:bg-vigia-teal/5"
                  )}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </fieldset>
      )}

      <div
        className={cn(
          "grid gap-3",
          compact ? "grid-cols-1" : "sm:grid-cols-[1fr_1.4fr_auto]"
        )}
      >
        <div className="space-y-1.5">
          <Label htmlFor={nomeId} className="sr-only">
            Nome
          </Label>
          <Input
            id={nomeId}
            name="nome"
            type="text"
            placeholder="Seu nome"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            autoComplete="name"
            required
            disabled={status === "loading"}
            className="h-12"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor={contatoId} className="sr-only">
            Email ou WhatsApp
          </Label>
          <Input
            id={contatoId}
            name="contato"
            type="text"
            inputMode="email"
            placeholder="Email ou WhatsApp"
            value={contato}
            onChange={handleContatoChange}
            autoComplete="email"
            required
            disabled={status === "loading"}
            aria-invalid={!!contatoError}
            aria-describedby={contatoError ? `${contatoId}-err` : undefined}
            className="h-12"
          />
          {contatoError && (
            <p
              id={`${contatoId}-err`}
              className="text-xs text-vigia-down"
            >
              {contatoError}
            </p>
          )}
        </div>
        <Button
          type="submit"
          size="lg"
          disabled={status === "loading"}
          className={cn("h-12 w-full sm:w-auto", compact ? "" : "sm:px-6")}
        >
          {status === "loading" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Enviando...
            </>
          ) : (
            ctaText
          )}
        </Button>
      </div>

      {errorMsg && (
        <p className="text-sm text-vigia-down" role="alert">
          {errorMsg}
        </p>
      )}

      <p className="text-xs text-vigia-ink-muted">
        Sem cartão. Acesso antecipado + 40% off vitalício pra fundadores.
      </p>
    </form>
  );
}
