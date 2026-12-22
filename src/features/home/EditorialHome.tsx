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
      ? "7/7 langkah selesai — siap buat cadangan"
      : completedCount > 0
        ? `Lanjut Hari ${nextIncompleteDay} (${completedCount}/7 selesai)`
        : "Mulai dari Hari 1 · 15 menit pertama";

  const karyawanStatus =
    impactCount > 0
      ? `${impactCount} catatan dampak tersimpan lokal`
      : "5 skenario batas kerja & jeda 25 menit";

  return (
    <>
      {/* Band 1: Pembuka Editorial Asimetris */}
      <section className="mx-auto grid w-[min(1080px,100%-32px)] grid-cols-1 items-center gap-10 py-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14 lg:py-16">
        <div className="space-y-5">
          <p className="text-xs font-bold tracking-[0.1em] uppercase text-primary motion-safe:animate-enter-up">
            Jejak Ikhtiar · Edisi Mandiri Tanpa Akun
          </p>

          <h1 className="font-display text-[clamp(2.35rem,5vw,3.65rem)] leading-[1.05] font-semibold tracking-[-0.03em] text-base-content motion-safe:animate-enter-up [animation-delay:50ms]">
            Kalau semuanya terasa buntu, mulai dari satu pintu yang paling dekat hari ini.
          </h1>

          <p className="max-w-[48ch] text-[1.03rem] leading-relaxed text-ink-muted motion-safe:animate-enter-up [animation-delay:100ms]">
            Satu ruang tenang untuk menyusun bukti karya pertama, menjaga batas jam kerja saat mulai lelah, atau berhenti sejenak membaca kisah yang pernah melewati titik yang sama.
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-base-300 pt-4 text-[0.83rem] text-ink-muted motion-safe:animate-enter-up [animation-delay:150ms]">
            <span>Catatan tersimpan di perangkatmu</span>
            <span aria-hidden="true" className="hidden text-base-300 sm:inline">
              /
            </span>
            <span>Progres tidak direset walau sempat berhenti</span>
          </div>
        </div>

        <figure className="motion-safe:animate-enter-up [animation-delay:120ms]">
          <div className="relative aspect-[16/11] w-full overflow-hidden rounded-box border border-base-300 bg-base-100">
            <Image
              src="/images/hero-meja-pagi.webp"
              alt="Meja kayu pagi hari dengan buku sketsa halaman web, kopi hangat, dan laptop di dekat jendela"
              fill
              loading="eager"
              fetchPriority="high"
              sizes="(max-width: 1024px) 100vw, 480px"
              className="object-cover brightness-[0.98] contrast-[1.02]"
            />
          </div>
          <figcaption className="mt-2.5 text-xs text-ink-muted">
            Ilustrasi ruang mulai 15 menit pertama — kertas, pulpen, dan satu target kecil.
          </figcaption>
        </figure>
      </section>

      {/* Band 2: Tiga Pintu Masuk (Full-bleed, pembatas garis 1px) */}
      <section
        aria-label="Pilih pintu masuk"
        className="border-y border-base-300 bg-base-100"
      >
        <div className="mx-auto w-[min(1080px,100%-32px)]">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-base-300 py-4">
            <span className="text-xs font-bold tracking-[0.09em] uppercase text-ink-muted">
              Pilih kondisi yang paling sesuai saat ini
            </span>
            <span className="text-xs text-ink-muted">
              3 jalur · Bisa pindah kapan saja
            </span>
          </div>

          <div className="grid grid-cols-1 divide-y divide-base-300 md:grid-cols-3 md:divide-x md:divide-y-0">
            {/* Pintu 01 */}
            <Link
              href="/studio"
              className="group flex h-full flex-col justify-between px-1 py-8 transition-colors hover:bg-base-200/55 md:px-7 md:py-10"
            >
              <div>
                <div className="mb-5 flex items-center justify-between text-xs font-bold tracking-[0.08em] uppercase text-primary">
                  <span>01 · Pencari Kerja</span>
                  <CodeXml className="h-4 w-4" strokeWidth={1.9} />
                </div>
                <h2 className="mb-3 font-display text-[1.55rem] leading-[1.18] font-semibold tracking-tight text-base-content">
                  Bangun 1 bukti karya dalam 7 hari
                </h2>
                <p className="text-[0.94rem] leading-relaxed text-ink-muted">
                  Untuk mahasiswa akhir dan pencari kerja. Brief UMKM realistis, langkah harian 15 menit, hingga draf studi kasus siap salin.
                </p>
              </div>

              <div className="mt-7 space-y-2 border-t border-base-300/70 pt-4">
                <p className="text-xs font-semibold text-primary">
                  {studioStatus}
                </p>
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-base-content group-hover:text-primary">
                  Buka Studio 7 Hari
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    strokeWidth={2.2}
                  />
                </span>
              </div>
            </Link>

            {/* Pintu 02 */}
            <Link
              href="/karyawan"
              className="group flex h-full flex-col justify-between px-1 py-8 transition-colors hover:bg-base-200/55 md:px-7 md:py-10"
            >
              <div>
                <div className="mb-5 flex items-center justify-between text-xs font-bold tracking-[0.08em] uppercase text-amber-text">
                  <span>02 · Pekerja &amp; Karyawan</span>
                  <Briefcase className="h-4 w-4" strokeWidth={1.9} />
                </div>
                <h2 className="mb-3 font-display text-[1.55rem] leading-[1.18] font-semibold tracking-tight text-base-content">
                  Jaga batas kerja &amp; ritme bernapas
                </h2>
                <p className="text-[0.94rem] leading-relaxed text-ink-muted">
                  Untuk yang sudah bekerja dan mulai lelah. Susun draf batas jam kerja, catat dampak nyata, atur jeda 25 menit, dan cek tanda loker janggal.
                </p>
              </div>

              <div className="mt-7 space-y-2 border-t border-base-300/70 pt-4">
                <p className="text-xs font-semibold text-amber-text">
                  {karyawanStatus}
                </p>
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-base-content group-hover:text-primary">
                  Buka Jalur Karyawan
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    strokeWidth={2.2}
                  />
                </span>
              </div>
            </Link>

            {/* Pintu 03 */}
            <Link
              href="/kisah"
              className="group flex h-full flex-col justify-between px-1 py-8 transition-colors hover:bg-base-200/55 md:px-7 md:py-10"
            >
              <div>
                <div className="mb-5 flex items-center justify-between text-xs font-bold tracking-[0.08em] uppercase text-ink-muted">
                  <span>03 · Ruang Baca</span>
                  <BookOpen className="h-4 w-4" strokeWidth={1.9} />
                </div>
                <h2 className="mb-3 font-display text-[1.55rem] leading-[1.18] font-semibold tracking-tight text-base-content">
                  Baca kisah yang pernah mentok juga
                </h2>
                <p className="text-[0.94rem] leading-relaxed text-ink-muted">
                  Saring berdasarkan umur dan situasi: ditolak kerja, salah jurusan, atau usaha gagal. Saat ini berlabel Contoh hingga kurasi berizin terbit.
                </p>
              </div>

              <div className="mt-7 space-y-2 border-t border-base-300/70 pt-4">
                <p className="text-xs font-semibold text-ink-muted">
                  Tanpa klaim motivasi berlebihan
                </p>
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-base-content group-hover:text-primary">
                  Buka Ruang Kisah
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

      {/* Band 3: Sorotan Editorial Dua Kolom */}
      <Reveal>
        <section className="mx-auto w-[min(1080px,100%-32px)] py-14 lg:py-16">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12">
            <article className="space-y-4">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-box border border-base-300 bg-base-100">
                <Image
                  src="/images/studio-proses.webp"
                  alt="Tangan menyusun sketsa halaman web di samping laptop pada meja kayu dekat jendela"
                  fill
                  sizes="(max-width: 768px) 100vw, 500px"
                  className="object-cover brightness-[0.98] contrast-[1.02]"
                />
              </div>
              <p className="text-xs font-bold tracking-[0.08em] uppercase text-primary">
                Hasil yang dibawa pulang
              </p>
              <h2 className="font-display text-[1.45rem] leading-snug font-semibold text-base-content">
                Bukan sekadar daftar centang, tapi berkas siap pakai
              </h2>
              <p className="text-[0.95rem] leading-relaxed text-ink-muted">
                Jalur 7 hari dirancang agar kamu selesai dengan satu proyek simulasi terbit, draf studi kasus jujur, dan catatan langkah yang jelas—tanpa menjanjikan hasil wawancara instan.
              </p>
            </article>

            <article className="space-y-4">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-box border border-base-300 bg-base-100">
                <Image
                  src="/images/karyawan-rehat.webp"
                  alt="Laptop tertutup di meja kayu sore hari bersama segelas air putih dan tanaman kecil"
                  fill
                  sizes="(max-width: 768px) 100vw, 500px"
                  className="object-cover brightness-[0.98] contrast-[1.02]"
                />
              </div>
              <p className="text-xs font-bold tracking-[0.08em] uppercase text-amber-text">
                Dirancang untuk ketenangan
              </p>
              <h2 className="font-display text-[1.45rem] leading-snug font-semibold text-base-content">
                Tidak ada notifikasi mengejar, tidak ada akun wajib
              </h2>
              <p className="text-[0.95rem] leading-relaxed text-ink-muted">
                Semua progres, catatan dampak, dan draf pesan tinggal di penyimpanan lokal perangkatmu dengan opsi cadangan `.json`. Kalau hari ini terlalu berat, cukup tutup laptop dan lanjut besok.
              </p>
            </article>
          </div>
        </section>
      </Reveal>

      {/* Band 4: Ayat Penguat */}
      <Reveal>
        <VerseBand />
      </Reveal>

      {/* Band 5: Batasan Jujur Sebelum Footer */}
      <Reveal delayMs={40}>
        <section className="mx-auto w-[min(1080px,100%-32px)] py-12">
          <div className="grid grid-cols-1 gap-6 border-t border-base-300 pt-8 text-[0.92rem] md:grid-cols-3 md:gap-8">
            <div>
              <h3 className="mb-1.5 font-bold text-base-content">
                Apa yang situs ini lakukan
              </h3>
              <p className="text-ink-muted">
                Membantu memecah target besar menjadi langkah 15 menit yang rapi dan menyediakan alat bantu harian lokal.
              </p>
            </div>
            <div>
              <h3 className="mb-1.5 font-bold text-base-content">
                Apa yang bukan situs ini
              </h3>
              <p className="text-ink-muted">
                Bukan layanan psikologi klinis, bukan jaminan diterima kerja, dan tidak menyimpan catatan pribadimu di database server.
              </p>
            </div>
            <div>
              <h3 className="mb-1.5 font-bold text-base-content">
                Transparansi versi uji coba
              </h3>
              <p className="text-ink-muted">
                Baca detail lengkap di{" "}
                <Link
                  href="/tentang"
                  className="font-semibold text-primary underline underline-offset-4 hover:text-primary-hover"
                >
                  Tentang
                </Link>{" "}
                dan{" "}
                <Link
                  href="/privasi"
                  className="font-semibold text-primary underline underline-offset-4 hover:text-primary-hover"
                >
                  Privasi
                </Link>
                , atau buka{" "}
                <Link
                  href="/bantuan"
                  className="font-semibold text-primary underline underline-offset-4 hover:text-primary-hover"
                >
                  Bantuan
                </Link>{" "}
                kapan pun perlu.
              </p>
            </div>
          </div>
        </section>
      </Reveal>
    </>
  );
}