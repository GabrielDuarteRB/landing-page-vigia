export type WaitlistSource = "hero" | "pricing" | "final";

export interface WaitlistPayload {
  nome: string;
  email?: string;
  whatsapp?: string;
  price_range?: string;
  source: WaitlistSource;
}

export interface SubmitResult {
  ok: boolean;
  message: string;
}

const BR_WHATSAPP_REGEX = /^\(?\d{2}\)?\s?9?\d{4}-?\d{4}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(value: string): boolean {
  return EMAIL_REGEX.test(value.trim());
}

export function isValidWhatsapp(value: string): boolean {
  const digits = value.replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("9")) return true;
  if (digits.length === 13 && digits.startsWith("55")) return true;
  if (digits.length === 10) return true;
  return BR_WHATSAPP_REGEX.test(value);
}

export function formatWhatsapp(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 13);
  if (digits.length === 0) return "";
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function normalizeWhatsapp(value: string): string {
  const digits = value.replace(/\D/g, "");
  if (digits.startsWith("55") && digits.length === 13) return digits;
  if (digits.length === 11) return `55${digits}`;
  if (digits.length === 10) return `55${digits}`;
  return digits;
}

export async function submitWaitlist(
  payload: WaitlistPayload
): Promise<SubmitResult> {
  try {
    const res = await fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...payload,
        user_agent:
          typeof navigator !== "undefined" ? navigator.userAgent : "",
        referrer: typeof document !== "undefined" ? document.referrer : "",
      }),
    });

    const data = await res.json();

    if (res.ok && data.ok) {
      return { ok: true, message: "Tudo certo. Você tá na lista." };
    }

    return {
      ok: false,
      message: data.message || "Algo deu errado. Tenta de novo em alguns segundos?",
    };
  } catch {
    return {
      ok: false,
      message: "Algo deu errado. Tenta de novo em alguns segundos?",
    };
  }
}
