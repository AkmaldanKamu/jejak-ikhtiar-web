import { BoundaryDrafter } from "@/features/karyawan/BoundaryDrafter";
import { FocusTimer } from "@/features/karyawan/FocusTimer";
import { ImpactLog } from "@/features/karyawan/ImpactLog";
import { ScamChecker } from "@/features/karyawan/ScamChecker";
import type { Metadata } from "next";
import Image from "next/image";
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
          <p className="mb-2 text-xs font-bold tracking-[0.08em] uppercase text-primary">
            Jalur B (Lite)
          </p>
          <h1 className="mb-2 font-display text-[clamp(1.85rem,3.6vw,2.6rem)] leading-tight font-semibold tracking-tight text-base-content">
            Jalur karyawan
          </h1>
          <p className="max-w-[58ch] text-[0.98rem] text-ink-muted">
            Untuk kamu yang sudah bekerja dan mulai lelah. Susun draf batas jam kerja, catat satu dampak kerja nyata, jaga jeda fokus, dan cek tanda penipuan loker.
          </p>
        </div>
        <Link
          href="/#studio"
          className="text-sm font-semibold text-primary underline underline-offset-4 hover:text-primary-hover"
        >
          Lihat Studio 7 hari
        </Link>
      </div>

      <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[1.18fr_0.82fr]">
        <div className="card border border-base-300 bg-base-100">
          <div className="card-body gap-5 p-6">
            <BoundaryDrafter />
            <div className="divider my-0" />
            <ImpactLog />
          </div>
        </div>

        <div className="flex flex-col gap-5">
          <figure className="overflow-hidden rounded-box border border-base-300 bg-base-100">
            <div className="relative aspect-[16/10] w-full">
              <Image
                src="/images/karyawan-rehat.webp"
                alt="Meja kayu sore hari dengan laptop tertutup, segelas air putih, dan tanaman kecil di dekat jendela"
                fill
                loading="eager"
                fetchPriority="high"
                sizes="(max-width: 1024px) 100vw, 420px"
                className="object-cover brightness-[0.98] contrast-[1.02]"
              />
            </div>
            <figcaption className="border-t border-base-300/70 px-4 py-2 text-xs text-ink-muted">
              Menutup laptop tepat waktu juga bagian dari menjaga ritme kerja.
            </figcaption>
          </figure>

          <FocusTimer />
          <ScamChecker />
        </div>
      </div>
    </div>
  );
}