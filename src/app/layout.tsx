import type { Metadata } from "next";
import { Playfair_Display, Manrope } from "next/font/google";
import "./globals.css";
import { ClientShell } from "@/components/ClientShell";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin", "cyrillic"],
  weight: ["500", "600", "700", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

const title = "Mafia Vero — премиальный клуб мафия-ивентов в Минске";
const description =
  "Mafia Vero — 13 лет и 40 000+ игр «Мафия» для корпоративов, частных вечеров и особых событий. Digital-redesign концепт: cinematic experience, premium visual direction.";

export const metadata: Metadata = {
  metadataBase: new URL("https://muhammadsmsh89-stack.github.io/mafia-vero-concept/"),
  title: {
    default: title,
    template: "%s — Mafia Vero",
  },
  description,
  keywords: [
    "мафия минск",
    "mafia vero",
    "корпоратив мафия",
    "игра мафия на заказ",
    "тимбилдинг минск",
    "частная вечеринка мафия",
  ],
  openGraph: {
    title,
    description,
    type: "website",
    locale: "ru_RU",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" className={`${playfair.variable} ${manrope.variable} h-full antialiased`}>
      <body id="top" className="min-h-full bg-background text-foreground">
        <ClientShell>{children}</ClientShell>
      </body>
    </html>
  );
}
