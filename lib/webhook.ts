/**
 * Submissão da lista de espera via Google Apps Script webhook.
 *
 * O endpoint deve ser um Google Apps Script publicado como Web App
 * (Executar como: Eu | Acesso: Qualquer pessoa). O script no servidor
 * faz appendRow() em uma planilha com as colunas:
 *
 *   timestamp | nome | email | whatsapp | price_range | source | user_agent | referrer
 *
 * Veja `scripts/apps-script-webhook.gs` no repositório para o snippet
 * completo que cola no editor do Apps Script.
 *
 * O form da LP usa um único campo "contato" que aceita email OU WhatsApp
 * (auto-detectado pelo client). Aqui no payload eles são enviados em
 * colunas separadas pra facilitar filtro/sort na planilha.
 */

const DEFAULT_ENDPOINT = process.env.NEXT_PUBLIC_WAITLIST_WEBHOOK_URL || "";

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
  // Aceita formatos: 11912345678, 5511912345678, (11) 91234-5678, etc.
  if (digits.length === 11 && digits.startsWith("9")) return true;
  if (digits.length === 13 && digits.startsWith("55")) return true;
  if (digits.length === 10) return true; // fixo, aceito por simplicidade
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
  // celular com 9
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
  if (!DEFAULT_ENDPOINT) {
    console.warn(
      "[VIGIA] NEXT_PUBLIC_WAITLIST_WEBHOOK_URL não configurada. Lead em modo dry-run:",
      payload
    );
    return {
      ok: true,
      message: "Recebido (modo dry-run — configure o webhook para salvar na planilha).",
    };
  }

  try {
    const body = {
      timestamp: new Date().toISOString(),
      nome: payload.nome.trim(),
      email: payload.email?.trim() || "",
      whatsapp: payload.whatsapp ? normalizeWhatsapp(payload.whatsapp) : "",
      price_range: payload.price_range ?? "",
      source: payload.source,
      user_agent:
        typeof navigator !== "undefined" ? navigator.userAgent : "server",
      referrer: typeof document !== "undefined" ? document.referrer : "",
    };

    await fetch(DEFAULT_ENDPOINT, {
      method: "POST",
      // Apps Script Web Apps não suportam custom headers, content-type precisa ser text/plain
      // pra evitar preflight CORS e cair no handler doPost.
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(body),
      mode: "no-cors",
    });

    return { ok: true, message: "Tudo certo. Você tá na lista." };
  } catch (err) {
    console.error("[VIGIA] Erro ao enviar lead:", err);
    return {
      ok: false,
      message: "Algo deu errado. Tenta de novo em alguns segundos?",
    };
  }
}
