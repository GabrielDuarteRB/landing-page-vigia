import type { Metadata, Viewport } from "next";
import { Sora } from "next/font/google";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-sora",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0F1729",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://vigia.app"),
  title: {
    default: "VIGIA — Monitor de uptime pra agências | Lista de espera",
    template: "%s | VIGIA",
  },
  description:
    "Monitore os sites dos seus clientes e seja avisado no WhatsApp antes de qualquer um perceber. White label completo, preço em real, Pix recorrente. Acesso antecipado para agências.",
  keywords: [
    "monitor de uptime",
    "uptime monitor brasil",
    "monitoramento sites agências",
    "alerta whatsapp",
    "white label status page",
    "ferramenta para agências web",
    "VIGIA",
  ],
  authors: [{ name: "VIGIA" }],
  creator: "VIGIA",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://vigia.app",
    siteName: "VIGIA",
    title: "VIGIA — Monitor de uptime pra agências",
    description:
      "Seja avisado no WhatsApp antes do seu cliente perceber que o site caiu. White label, preço em real, Pix recorrente.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "VIGIA — Monitor de uptime para agências",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "VIGIA — Monitor de uptime pra agências",
    description:
      "Alertas de uptime via WhatsApp, white label completo, preço em real.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "VIGIA",
    url: "https://vigia.app",
    logo: "https://vigia.app/favicon.svg",
    description:
      "Monitor de uptime para agências web no Brasil. Alertas via WhatsApp, white label completo, preço em real.",
    foundingDate: "2025",
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: "ola@vigia.app",
      availableLanguage: ["Portuguese"],
    },
    sameAs: [
      "https://instagram.com/vigia.app",
      "https://linkedin.com/company/vigia",
    ],
  };

  return (
    <html lang="pt-BR" className={sora.variable}>
      <body className="font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
