import { StudioPageClient } from "@/features/studio/StudioPageClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Studio 7 Hari — Jejak Ikhtiar",
  description:
    "Panduan 7 hari membangun satu bukti karya simulasi beserta ceklis evaluasi, tautan proyek, dan draf studi kasus lokal.",
};

export default function StudioPage() {
  return <StudioPageClient />;
}