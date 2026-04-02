import type { Metadata } from "next";
import { Exo_2 } from "next/font/google";
import "./globals.css";

// Exo 2: geometric futuristic sans — oval letterforms, ultra-light weights.
// Self-hosted by Next.js (no external request at runtime).
const exo2 = Exo_2({
  subsets: ["latin"],
  weight: ["200", "300", "400"],
  variable: "--font-hero",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CRELOSA POC 2.0 — Soluciones de Comunicación Crítica",
  description:
    "Push-over-Cellular de misión crítica. Dispositivos Hytera PNC660 y PNC560. Cifrado AES-256, cobertura nacional.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={exo2.variable}>
      <body>{children}</body>
    </html>
  );
}
