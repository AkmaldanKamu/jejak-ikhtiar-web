import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { CrisisModal } from "@/components/safety/CrisisModal";
import { SoftBanner } from "@/components/safety/SoftBanner";
import type { Metadata } from "next";
import { Amiri, Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-fraunces",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const amiri = Amiri({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  style: ["normal"],
  variable: "--font-amiri",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Jejak Ikhtiar — Mulai dari 15 Menit Hari Ini",
  description:
    "Platform tanpa login untuk membuat satu bukti karya simulasi dalam 7 hari. Catatanmu disimpan di perangkatmu.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="id"
      data-theme="jejak"
      className={`${fraunces.variable} ${plusJakartaSans.variable} ${amiri.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var p=localStorage.getItem('jejak_ikhtiar_palette_v1');if(p==='biru'||p==='hijau'||p==='merah'){document.documentElement.dataset.palette=p;}}catch(e){}`,
          }}
        />
      </head>
      <body className="flex min-h-screen flex-col bg-base-200 font-sans text-base-content antialiased">
        <Header />
        <SoftBanner />
        <main className="flex-1">{children}</main>
        <Footer />
        <CrisisModal />
      </body>
    </html>
  );
}