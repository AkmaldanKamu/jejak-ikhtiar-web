import { StudioPageClient } from "@/features/studio/StudioPageClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Studio 7 Hari — Jejak Ikhtiar",
  description:
    "Panduan 7 hari membangun satu bukti karya simulasi untuk bidang Frontend, UI/UX, Data, Copywriting, serta Admin & Operasional. Progres tiap bidang tersimpan terpisah di perangkatmu.",
};

export default function StudioPage() {
  return <StudioPageClient />;
}