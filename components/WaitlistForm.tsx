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
}

const PRICE_OPTIONS: { value: string; label: string }[] = [
  { value: "9.99", label: "R$ 9,99" },
  { value: "19.99", label: "R$ 19,99" },
  { value: "29.99", label: "R$ 29,99" },
  { value: "39.99", label: "R$ 39,99" },
  { value: "49.99", label: "R$ 49,99" },
  { value: "59.99", label: "R$ 59,99" },
  { value: "69.99", label: "R$ 69,99" },
];

export function WaitlistForm({
  source,
  priceRange,
  onPriceRangeChange,
  showPriceQuestion = false,
  ctaText = "Entrar na lista de espera",
  className,
}: WaitlistFormProps) {
  const nomeId = useId();
  const emailId = useId();
  const whatsappId = useId();

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [selectedRange, setSelectedRange] = useState<string | undefined>(
    priceRange
  );
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [emailError, setEmailError] = useState("");
  const [whatsappError, setWhatsappError] = useState("");

  const handleWhatsappChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setWhatsapp(formatWhatsapp(e.target.value));
    if (whatsappError) setWhatsappError("");
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    if (emailError) setEmailError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (nome.trim().length < 2) {
      setErrorMsg("Coloca teu nome aí.");
      setEmailError("");
      setWhatsappError("");
      return;
    }

    const trimmedEmail = email.trim();
    const trimmedWhatsapp = whatsapp.trim();

    if (trimmedEmail.length === 0 && trimmedWhatsapp.length === 0) {
      setErrorMsg("");
      setEmailError("");
      setWhatsappError("Coloca pelo menos teu email ou WhatsApp.");
      return;
    }

    let hasError = false;
    if (trimmedEmail.length > 0 && !isValidEmail(trimmedEmail)) {
      setEmailError("Esse email não parece válido. Dá uma olhada?");
      hasError = true;
    } else {
      setEmailError("");
    }

    if (
      trimmedWhatsapp.length > 0 &&
      !isValidWhatsapp(trimmedWhatsapp)
    ) {
      setWhatsappError("Esse WhatsApp não tá completo. Ex: (11) 91234-5678");
      hasError = true;
    } else {
      setWhatsappError("");
    }

    if (hasError) {
      setErrorMsg("");
      return;
    }

    if (showPriceQuestion && !selectedRange) {
      setErrorMsg("Escolhe uma faixa de preço pra continuar.");
      return;
    }

    setErrorMsg("");
    setStatus("loading");

    const result = await submitWaitlist({
      nome,
      email: trimmedEmail,
      whatsapp: trimmedWhatsapp,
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
          por lá é onde a gente se fala.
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

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="space-y-1.5 sm:col-span-1">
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
        <div className="space-y-1.5 sm:col-span-1">
          <Label htmlFor={emailId} className="sr-only">
            Email
          </Label>
          <Input
            id={emailId}
            name="email"
            type="email"
            inputMode="email"
            placeholder="voce@email.com"
            value={email}
            onChange={handleEmailChange}
            autoComplete="email"
            disabled={status === "loading"}
            aria-invalid={!!emailError}
            aria-describedby={emailError ? `${emailId}-err` : undefined}
            className="h-12"
          />
          {emailError && (
            <p
              id={`${emailId}-err`}
              className="text-xs text-vigia-down"
            >
              {emailError}
            </p>
          )}
        </div>
        <div className="space-y-1.5 sm:col-span-1">
          <Label htmlFor={whatsappId} className="sr-only">
            WhatsApp
          </Label>
          <Input
            id={whatsappId}
            name="whatsapp"
            type="tel"
            inputMode="tel"
            placeholder="(11) 91234-5678"
            value={whatsapp}
            onChange={handleWhatsappChange}
            autoComplete="tel"
            disabled={status === "loading"}
            aria-invalid={!!whatsappError}
            aria-describedby={whatsappError ? `${whatsappId}-err` : undefined}
            className="h-12"
          />
          {whatsappError && (
            <p
              id={`${whatsappId}-err`}
              className="text-xs text-vigia-down"
            >
              {whatsappError}
            </p>
          )}
        </div>
        <div className="flex items-stretch sm:col-span-1">
          <Button
            type="submit"
            size="lg"
            disabled={status === "loading"}
            className="h-12 w-full"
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
      </div>

      <p className="text-[11px] font-medium uppercase tracking-wider text-vigia-ink-muted">
        Pelo menos um é obrigatório
      </p>

      {errorMsg && (
        <p className="text-sm text-vigia-down" role="alert">
          {errorMsg}
        </p>
      )}

      <p className="text-xs text-vigia-ink-muted">
        Sem cartão. Acesso antecipado + 40% off nos 6 primeiros meses pra fundadores.
      </p>
    </form>
  );
}
