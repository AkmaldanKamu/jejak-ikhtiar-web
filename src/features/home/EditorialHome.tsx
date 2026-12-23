"use client";

import { Reveal } from "@/components/ui/Reveal";
import { VerseBand } from "@/features/onboarding/VerseBand";
import { useJejakStore } from "@/hooks/useJejakStore";
import { ArrowRight, BookOpen, Briefcase, CodeXml } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function EditorialHome() {
  const { state } = useJejakStore();

  const completedCount = state.completedDays.length;
  const impactCount = state.impacts.length;

  let nextIncompleteDay = 7;
  for (let d = 1; d <= 7; d++) {
    if (!state.completedDays.includes(d)) {
      nextIncompleteDay = d;
      break;
    }
  }

  const studioStatus =
    completedCount === 7
      ? "7/7 selesai"
      : completedCount > 0
        ? `Lanjut Hari ${nextIncompleteDay} (${completedCount}/7)`
        : "";

  const karyawanStatus =
    impactCount > 0 ? `${impactCount} catatan tersimpan` : "";

  return (
    <>
      <section className="mx-auto grid w-[min(1080px,100%-32px)] grid-cols-1 items-center gap-10 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:py-16">
        <div className="space-y-4">
          <h1 className="font-display text-[clamp(2.45rem,5.2vw,3.85rem)] leading-[1.04] font-semibold tracking-[-0.03em] text-base-content motion-safe:animate-enter-up">
            Mulai dari satu pintu.
          </h1>

          <p className="max-w-[44ch] text-[1.05rem] leading-relaxed text-ink-muted motion-safe:animate-enter-up [animation-delay:60ms]">
            Untuk kamu yang sedang membangun karya pertama, menjaga batas kerja, atau butuh ruang baca sebentar.
          </p>
        </div>

        <div className="relative aspect-[16/11] w-full overflow-hidden rounded-box border border-base-300 bg-base-100 motion-safe:animate-enter-up [animation-delay:110ms]">
          <Image
            src="/images/hero-meja-pagi.webp"
            alt="Meja kayu pagi hari dengan buku sketsa, kopi hangat, dan laptop"
            fill
            loading="eager"
            fetchPriority="high"
            sizes="(max-width: 1024px) 100vw, 490px"
            className="object-cover brightness-[0.98] contrast-[1.02]"
          />
        </div>
      </section>

      <section
        aria-label="Menu utama"
        className="border-y border-base-300 bg-base-100"
      >
        <div className="mx-auto w-[min(1080px,100%-32px)]">
          <div className="grid grid-cols-1 divide-y divide-base-300 md:grid-cols-3 md:divide-x md:divide-y-0">
            <Link
              href="/studio"
              className="group flex h-full flex-col justify-between px-1 py-8 transition-colors hover:bg-base-200/55 md:px-7 md:py-10"
            >
              <div>
                <div className="mb-5 flex items-center justify-between text-xs font-bold tracking-[0.08em] uppercase text-primary">
                  <span>01 · Portofolio</span>
                  <CodeXml className="h-4 w-4" strokeWidth={1.9} />
                </div>
                <h2 className="mb-2.5 font-display text-[1.55rem] leading-[1.18] font-semibold tracking-tight text-base-content">
                  Bangun 1 bukti karya dalam 7 hari
                </h2>
                <p className="text-[0.94rem] leading-relaxed text-ink-muted">
                  Brief UMKM, langkah harian, dan draf studi kasus siap salin.
                </p>
              </div>

              <div className="mt-7 flex items-center justify-between border-t border-base-300/70 pt-4">
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-base-content group-hover:text-primary">
                  Buka Studio
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    strokeWidth={2.2}
                  />
                </span>
                {studioStatus && (
                  <span className="text-xs font-semibold text-primary">
                    {studioStatus}
                  </span>
                )}
              </div>
            </Link>

            <Link
              href="/karyawan"
              className="group flex h-full flex-col justify-between px-1 py-8 transition-colors hover:bg-base-200/55 md:px-7 md:py-10"
            >
              <div>
                <div className="mb-5 flex items-center justify-between text-xs font-bold tracking-[0.08em] uppercase text-amber-text">
                  <span>02 · Karyawan</span>
                  <Briefcase className="h-4 w-4" strokeWidth={1.9} />
                </div>
                <h2 className="mb-2.5 font-display text-[1.55rem] leading-[1.18] font-semibold tracking-tight text-base-content">
                  Batas kerja &amp; jeda
                </h2>
                <p className="text-[0.94rem] leading-relaxed text-ink-muted">
                  Draf pesan batas jam kerja, catatan dampak, dan timer 25 menit.
                </p>
              </div>

              <div className="mt-7 flex items-center justify-between border-t border-base-300/70 pt-4">
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-base-content group-hover:text-primary">
                  Buka Jalur
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    strokeWidth={2.2}
                  />
                </span>
                {karyawanStatus && (
                  <span className="text-xs font-semibold text-amber-text">
                    {karyawanStatus}
                  </span>
                )}
              </div>
            </Link>

            <Link
              href="/kisah"
              className="group flex h-full flex-col justify-between px-1 py-8 transition-colors hover:bg-base-200/55 md:px-7 md:py-10"
            >
              <div>
                <div className="mb-5 flex items-center justify-between text-xs font-bold tracking-[0.08em] uppercase text-ink-muted">
                  <span>03 · Kisah</span>
                  <BookOpen className="h-4 w-4" strokeWidth={1.9} />
                </div>
                <h2 className="mb-2.5 font-display text-[1.55rem] leading-[1.18] font-semibold tracking-tight text-base-content">
                  Mereka yang pernah mentok
                </h2>
                <p className="text-[0.94rem] leading-relaxed text-ink-muted">
                  Cerita soal ditolak kerja, salah jurusan, atau usaha gagal.
                </p>
              </div>

              <div className="mt-7 flex items-center justify-between border-t border-base-300/70 pt-4">
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-base-content group-hover:text-primary">
                  Baca Kisah
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    strokeWidth={2.2}
                  />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <Reveal>
        <VerseBand />
      </Reveal>
    </>
  );
}
