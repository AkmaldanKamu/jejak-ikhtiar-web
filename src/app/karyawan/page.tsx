import { BoundaryDrafter } from "@/features/karyawan/BoundaryDrafter";
import { FocusTimer } from "@/features/karyawan/FocusTimer";
import { ImpactLog } from "@/features/karyawan/ImpactLog";
import { ScamChecker } from "@/features/karyawan/ScamChecker";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Jalur Karyawan — Jejak Ikhtiar",
  description:
    "Buat draf batas jam kerja, catat satu dampak kerja nyata, jaga ritme fokus, dan cek cepat tanda penipuan loker.",
};

export default function KaryawanPage() {
  return (
    <div className="mx-auto w-[min(1080px,100%-32px)] py-12">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-sm font-bold text-accent">Jalur B (Lite)</p>
          <h1 className="mb-2 text-[clamp(1.75rem,3.4vw,2.5rem)] leading-tight font-extrabold tracking-tight text-ink">
            Jalur karyawan
          </h1>
          <p className="max-w-[60ch] text-[0.98rem] text-ink-muted">
            Untuk kamu yang sudah bekerja dan mulai lelah. Susun draf batas jam kerja, catat satu dampak kerja nyata, jaga jeda fokus, dan cek tanda penipuan loker.
          </p>
        </div>
        <Link
          href="/#studio"
          className="text-sm font-semibold text-accent underline underline-offset-4 hover:text-accent-hover"
        >
          Lihat Studio 7 hari
        </Link>
      </div>

      <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6 rounded-xl border border-border bg-surface p-6">
          <BoundaryDrafter />
          <hr className="border-t border-border" />
          <ImpactLog />
        </div>

        <div className="flex flex-col gap-5">
          <FocusTimer />
          <ScamChecker />
        </div>
      </div>
    </div>
  );
}