import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { CrisisModal } from "@/components/safety/CrisisModal";
import { SoftBanner } from "@/components/safety/SoftBanner";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jejak Ikhtiar — Mulai dari 15 Menit Hari Ini",
  description:
    "Platform tanpa login untuk membuat satu bukti karya simulasi dalam 7 hari. Catatanmu disimpan di perangkatmu.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className="flex min-h-screen flex-col bg-bg text-ink antialiased">
        <Header />
        <SoftBanner />
        <main className="flex-1">{children}</main>
        <Footer />
        <CrisisModal />
      </body>
    </html>
  );
}