import { NextRequest, NextResponse } from "next/server";

const GOOGLE_FORM_URL = process.env.GOOGLE_FORM_URL || process.env.NEXT_PUBLIC_GOOGLE_FORM_URL || "";
const WEBHOOK_URL = process.env.WAITLIST_WEBHOOK_URL || process.env.NEXT_PUBLIC_WAITLIST_WEBHOOK_URL || "";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const nome = body.nome?.trim() || "";
    const email = body.email?.trim() || "";
    const whatsapp = body.whatsapp?.trim() || "";
    const priceRange = body.price_range || "";
    const source = body.source || "";
    const userAgent = body.user_agent || "";
    const referrer = body.referrer || "";

    if (GOOGLE_FORM_URL) {
      const gfParams = new URLSearchParams({
        "entry.1687857031": nome,
        "entry.262218882": email,
        "entry.178812594": whatsapp,
        "entry.831678049": priceRange,
      });

      fetch(GOOGLE_FORM_URL, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: gfParams.toString(),
      }).catch(() => {});
    }

    if (WEBHOOK_URL) {
      const webhookBody = {
        timestamp: new Date().toISOString(),
        nome,
        email,
        whatsapp,
        price_range: priceRange,
        source,
        user_agent: userAgent,
        referrer,
      };

      fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(webhookBody),
      }).catch(() => {});
    }

    return NextResponse.json({
      ok: true,
      message: "Tudo certo. Você tá na lista.",
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: "Algo deu errado. Tenta de novo em alguns segundos?",
      },
      { status: 500 }
    );
  }
}
