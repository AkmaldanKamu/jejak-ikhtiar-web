"use client";

import { Reveal } from "@/components/ui/Reveal";
import boundariesJson from "@/data/boundaries.json";
import briefsJson from "@/data/briefs.json";
import fieldsJson from "@/data/fields.json";
import { VerseBand } from "@/features/onboarding/VerseBand";
import { useJejakStore } from "@/hooks/useJejakStore";
import type { FieldId, FieldOption } from "@/types/jejak";
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  Briefcase,
  ChartColumn,
  ClipboardList,
  CodeXml,
  Palette,
  PenLine,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { type ComponentType, useState } from "react";

const fields = fieldsJson as FieldOption[];

type IconComponent = ComponentType<{ className?: string; strokeWidth?: number }>;

const FIELD_ICONS: Record<FieldId, IconComponent> = {
  frontend: CodeXml,
  uiux: Palette,
  data: ChartColumn,
  copywriting: PenLine,
  admin: ClipboardList,
};

const SHORT_LABELS: Record<FieldId, string> = {
  frontend: "Web",
  uiux: "UI/UX",
  data: "Data",
  copywriting: "Copywriting",
  admin: "Admin",
};

export function EditorialHome() {
  const router = useRouter();
  const { state, actions } = useJejakStore();
  const [previewId, setPreviewId] = useState<FieldId | null>(null);

  const activePreviewId = previewId ?? state.fieldId;
  const activeField =
    fields.find((f) => f.id === activePreviewId) ?? fields[0];
  const ActiveFieldIcon = FIELD_ICONS[activeField.id];

  const completedCount = state.completedDays.length;
  const impactCount = state.impacts.length;

  let nextIncompleteDay = 7;
  for (let d = 1; d <= 7; d++) {
    if (!state.completedDays.includes(d)) {
      nextIncompleteDay = d;
      break;
    }
  }

  const heroCtaLabel =
    completedCount === 7
      ? "Lihat hasil 7 hari"
      : completedCount > 0
        ? `Lanjut Hari ${nextIncompleteDay}`
        : "Mulai Studio 7 Hari";

  const studioStatus =
    completedCount === 7
      ? "7/7 selesai"
      : completedCount > 0
        ? `Lanjut Hari ${nextIncompleteDay} (${completedCount}/7)`
        : "";

  const karyawanStatus =
    impactCount > 0 ? `${impactCount} catatan tersimpan` : "";

  function handleStartSelectedField() {
    actions.setFieldId(activeField.id);
    router.push("/studio");
  }

  return (
    <>
      <section className="relative flex min-h-[calc(100svh-4rem)] w-full flex-col justify-between overflow-hidden bg-[var(--hero-mid)] text-white">
        <Image
          src="/images/hero-meja-pagi.webp"
          alt="Meja kayu pagi hari dengan buku sketsa, kopi hangat, dan laptop"
          fill
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-center brightness-[0.88] contrast-[1.03]"
        />

        {/* Overlay mobile (vertikal) & desktop (horizontal) mengikuti variabel palet */}
        <div
          aria-hidden="true"
          className="absolute inset-0 lg:hidden"
          style={{
            background:
              "linear-gradient(to bottom, color-mix(in srgb, var(--hero-deep) 93%, transparent), color-mix(in srgb, var(--hero-mid) 84%, transparent), color-mix(in srgb, var(--hero-deep) 95%, transparent))",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 hidden lg:block"
          style={{
            background:
              "linear-gradient(to right, color-mix(in srgb, var(--hero-deep) 93%, transparent), color-mix(in srgb, var(--hero-mid) 80%, transparent), color-mix(in srgb, var(--hero-deep) 58%, transparent))",
          }}
        />

        <div className="relative z-10 mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[1.12fr_0.88fr] lg:gap-14 lg:px-12 lg:py-14">
          <div className="space-y-6">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/8 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[var(--hero-muted)] backdrop-blur-sm motion-safe:animate-enter-up">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--hero-accent)]" />
              Tanpa akun · Tersimpan di perangkatmu
            </p>

            <h1 className="max-w-[14ch] font-display text-[clamp(2.55rem,5.4vw,4.35rem)] leading-[1.04] font-semibold tracking-[-0.03em] text-white motion-safe:animate-enter-up [animation-delay:60ms]">
              Mulai dari{" "}
              <span className="text-[var(--hero-accent)]">15 menit</span> hari ini.
            </h1>

            <p className="max-w-[50ch] text-[1.03rem] leading-relaxed text-[var(--hero-text)]/90 sm:text-[1.08rem] motion-safe:animate-enter-up [animation-delay:110ms]">
              Ruang tenang untuk membangun bukti karya simulasi lintas bidang, menjaga batas jam kerja, atau membaca kisah mereka yang pernah mentok—tanpa kejar-kejaran sempurna.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1 motion-safe:animate-enter-up [animation-delay:160ms]">
              <Link
                href="/studio"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--hero-accent)] px-5 py-3 text-sm font-bold text-[var(--hero-accent-ink)] transition hover:bg-[var(--hero-accent-hover)] active:scale-[0.98]"
              >
                {heroCtaLabel}
                <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
              </Link>

              <Link
                href="/karyawan"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/18 active:scale-[0.98]"
              >
                <Briefcase className="h-4 w-4" strokeWidth={1.9} />
                Jalur karyawan
              </Link>
            </div>
          </div>

          <aside
            aria-label="Pratinjau jalur Studio 7 hari"
            className="rounded-2xl border border-white/15 p-5 shadow-2xl backdrop-blur-md sm:p-6 motion-safe:animate-enter-up [animation-delay:180ms]"
            style={{
              backgroundColor:
                "color-mix(in srgb, var(--hero-deep) 80%, transparent)",
            }}
          >
            <div className="mb-4 flex items-center justify-between gap-2">
              <span className="text-xs font-bold tracking-[0.08em] uppercase text-[var(--hero-accent)]">
                Intip jalur Studio
              </span>
              <span className="text-xs text-[var(--hero-subtle)]">
                {fields.length} bidang aktif
              </span>
            </div>

            <div
              role="group"
              aria-label="Pilih bidang untuk melihat langkah pertama"
              className="mb-5 flex flex-wrap gap-2"
            >
              {fields.map((field) => {
                const Icon = FIELD_ICONS[field.id];
                const selected = activeField.id === field.id;

                return (
                  <button
                    key={field.id}
                    type="button"
                    disabled={!field.enabled}
                    aria-pressed={selected}
                    onClick={() => {
                      if (field.enabled) setPreviewId(field.id);
                    }}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-45 ${
                      selected
                        ? "border-[var(--hero-accent)] bg-[var(--hero-accent)] text-[var(--hero-accent-ink)]"
                        : "border-white/20 bg-white/8 text-[var(--hero-text)] hover:border-white/40 hover:bg-white/15"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={1.9} />
                    {SHORT_LABELS[field.id]}
                  </button>
                );
              })}
            </div>

            <div
              key={activeField.id}
              className="space-y-3 rounded-xl border border-white/10 bg-white/6 p-4 motion-safe:animate-fade-in"
            >
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <ActiveFieldIcon
                  className="h-4 w-4 text-[var(--hero-accent)]"
                  strokeWidth={2}
                />
                {activeField.label}
              </div>

              <div className="space-y-1">
                <span className="block text-[0.7rem] font-bold tracking-wider uppercase text-[var(--hero-subtle)]">
                  Aksi 15 menit pertama
                </span>
                <p className="text-[0.91rem] leading-relaxed text-[var(--hero-text)]">
                  {activeField.firstWin}
                </p>
              </div>

              <div className="border-t border-white/10 pt-2.5">
                <span className="block text-[0.7rem] font-bold tracking-wider uppercase text-[var(--hero-subtle)]">
                  Target 7 hari
                </span>
                <p className="mt-0.5 text-[0.86rem] leading-relaxed text-[var(--hero-muted)]">
                  {activeField.deliverable}
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-[var(--hero-subtle)]">
                Tidak di-reset walau sempat bolong.
              </span>
              <button
                type="button"
                onClick={handleStartSelectedField}
                className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-bold text-[var(--hero-accent)] transition hover:text-[var(--hero-accent-hover)]"
              >
                Mulai {SHORT_LABELS[activeField.id]}
                <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
              </button>
            </div>
          </aside>
        </div>

        <div
          className="relative z-10 w-full border-t border-white/12 backdrop-blur-sm"
          style={{
            backgroundColor:
              "color-mix(in srgb, var(--hero-bar) 60%, transparent)",
          }}
        >
          <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-4 px-5 py-4 text-xs sm:px-8 sm:text-sm lg:px-12">
            <div className="flex flex-wrap items-center gap-x-8 gap-y-2 text-[var(--hero-muted)]">
              <span>
                <strong className="font-bold text-white">{fields.length}</strong>{" "}
                Bidang
              </span>
              <span>
                <strong className="font-bold text-white">
                  {briefsJson.length}
                </strong>{" "}
                Brief simulasi
              </span>
              <span>
                <strong className="font-bold text-white">
                  {boundariesJson.length}
                </strong>{" "}
                Draf batas kerja
              </span>
              <span>
                <strong className="font-bold text-white">0</strong> Wajib login
              </span>
            </div>

            <a
              href="#pintu"
              className="inline-flex items-center gap-1.5 font-semibold text-[var(--hero-accent)] transition hover:text-[var(--hero-accent-hover)]"
            >
              Lihat 3 pintu
              <ArrowDown className="h-4 w-4" strokeWidth={2} />
            </a>
          </div>
        </div>
      </section>

      <section
        id="pintu"
        aria-label="Menu utama"
        className="w-full scroll-mt-16 border-y border-base-300 bg-base-100"
      >
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 divide-y divide-base-300 md:grid-cols-3 md:divide-x md:divide-y-0">
            <Link
              href="/studio"
              className="group flex h-full flex-col justify-between px-1 py-9 transition-colors hover:bg-base-200/60 md:px-8 md:py-12"
            >
              <div>
                <div className="mb-5 flex items-center justify-between text-xs font-bold tracking-[0.08em] uppercase text-primary">
                  <span>01 · Portofolio</span>
                  <CodeXml className="h-4 w-4" strokeWidth={1.9} />
                </div>
                <h2 className="mb-2.5 font-display text-[1.6rem] leading-[1.18] font-semibold tracking-tight text-base-content">
                  Bangun 1 bukti karya dalam 7 hari
                </h2>
                <p className="text-[0.95rem] leading-relaxed text-ink-muted">
                  Brief UMKM &amp; kantor lintas 5 bidang, langkah harian, dan draf studi kasus siap salin.
                </p>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-base-300/70 pt-4">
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
              className="group flex h-full flex-col justify-between px-1 py-9 transition-colors hover:bg-base-200/60 md:px-8 md:py-12"
            >
              <div>
                <div className="mb-5 flex items-center justify-between text-xs font-bold tracking-[0.08em] uppercase text-amber-text">
                  <span>02 · Karyawan</span>
                  <Briefcase className="h-4 w-4" strokeWidth={1.9} />
                </div>
                <h2 className="mb-2.5 font-display text-[1.6rem] leading-[1.18] font-semibold tracking-tight text-base-content">
                  Batas kerja &amp; jeda
                </h2>
                <p className="text-[0.95rem] leading-relaxed text-ink-muted">
                  {boundariesJson.length} skenario draf pesan batas jam kerja, catatan dampak, dan timer 25 menit.
                </p>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-base-300/70 pt-4">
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
              className="group flex h-full flex-col justify-between px-1 py-9 transition-colors hover:bg-base-200/60 md:px-8 md:py-12"
            >
              <div>
                <div className="mb-5 flex items-center justify-between text-xs font-bold tracking-[0.08em] uppercase text-ink-muted">
                  <span>03 · Kisah</span>
                  <BookOpen className="h-4 w-4" strokeWidth={1.9} />
                </div>
                <h2 className="mb-2.5 font-display text-[1.6rem] leading-[1.18] font-semibold tracking-tight text-base-content">
                  Mereka yang pernah mentok
                </h2>
                <p className="text-[0.95rem] leading-relaxed text-ink-muted">
                  Cerita soal ditolak kerja, salah jurusan, atau usaha gagal dari berbagai latar belakang.
                </p>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-base-300/70 pt-4">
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