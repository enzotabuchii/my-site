import type { Metadata, Viewport } from "next";
import { Chakra_Petch, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import "@/styles/base.css";

const display = Chakra_Petch({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const texto = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-texto",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Enzo Seiji Delgado Tabuchi",
  description:
    "Desenvolvedor back-end (Node.js, NestJS, TypeScript) e estudante de Ciência da Computação na FIAP, interessado em robótica e automação.",
  openGraph: {
    title: "Enzo Seiji Delgado Tabuchi",
    description: "Back-end, robótica e automação. São Paulo.",
    type: "profile",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#E7EAEE" },
    { media: "(prefers-color-scheme: dark)", color: "#10151D" },
  ],
};

const marcarJs = `document.documentElement.setAttribute("data-js","")`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${texto.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: marcarJs }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
