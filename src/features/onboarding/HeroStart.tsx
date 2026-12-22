"use client";

import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import fieldsJson from "@/data/fields.json";
import { useJejakStore } from "@/hooks/useJejakStore";
import type { FieldId, FieldOption } from "@/types/jejak";
import { ArrowRight, ChartColumn, CodeXml, Palette, PenLine } from "lucide-react";
import Link from "next/link";
import type { ComponentType } from "react";

const fields = fieldsJson as FieldOption[];

type IconComponent = ComponentType<{ className?: string; strokeWidth?: number }>;

const FIELD_ICONS: Record<FieldId, IconComponent> = {
  frontend: CodeXml,
  uiux: Palette,
  data: ChartColumn,
  copywriting: PenLine,
};

export function HeroStart() {
  const { state, actions } = useJejakStore();
  const activeField = fields.find((f) => f.id === state.fieldId) ?? fields[0];

  function handleStart() {
    let nextDay = 7;
    for (let d = 1; d <= 7; d++) {
      if (!state.completedDays.includes(d)) {
        nextDay = d;
        break;
      }
    }
    actions.setCurrentDay(nextDay);
    document.getElementById("studio")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div>
      <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-surface/85 px-3 py-1 text-xs font-semibold text-ink-muted shadow-[0_2px_10px_rgba(23,35,29,0.04)] motion-safe:animate-enter-up">
        <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
        Tanpa akun · Catatanmu disimpan di perangkatmu
      </div>

      <h1 className="mb-4 font-display text-[clamp(2.1rem,4.6vw,3.35rem)] leading-[1.08] font-semibold tracking-[-0.025em] text-ink motion-safe:animate-enter-up [animation-delay:40ms]">
        Belum punya bukti karya? Buat satu, mulai 15 menit hari ini.
      </h1>

      <p className="mb-6 max-w-[52ch] text-[1.02rem] leading-relaxed text-ink-muted motion-safe:animate-enter-up [animation-delay:90ms]">
        Untuk pencari kerja dan mahasiswa akhir. Kamu dapat satu langkah kecil sekarang, lalu satu proyek simulasi dalam 7 hari—tanpa rasa bersalah kalau sempat bolong.
      </p>

      <div className="mb-4 motion-safe:animate-enter-up [animation-delay:140ms]">
        <span id="field-label" className="mb-2.5 block text-[0.94rem] font-bold text-ink">
          1. Bidang apa yang kamu incar?
        </span>
        <div role="group" aria-labelledby="field-label" className="flex flex-wrap gap-2">
          {fields.map((field) => {
            const Icon = FIELD_ICONS[field.id];
            return (
              <Chip
                key={field.id}
                active={state.fieldId === field.id}
                disabled={!field.enabled}
                onClick={() => {
                  if (field.enabled) actions.setFieldId(field.id);
                }}
                className="inline-flex items-center gap-1.5 active:scale-[0.98]"
              >
                <Icon className="h-4 w-4 shrink-0" strokeWidth={1.9} />
                {field.label}
              </Chip>
            );
          })}
        </div>
      </div>

      <div className="my-5 rounded-r-xl border-l-[3px] border-accent bg-surface/80 py-3 pr-4 pl-4 text-[0.95rem] text-ink shadow-[0_6px_22px_rgba(23,35,29,0.04)] motion-safe:animate-enter-up [animation-delay:190ms]">
        <strong className="mb-0.5 block text-sm font-bold text-accent">
          Aksi 15 menit pertamamu hari ini
        </strong>
        {activeField.firstWin}
      </div>

      <div className="motion-safe:animate-enter-up [animation-delay:240ms]">
        <Button onClick={handleStart} className="shadow-[0_8px_24px_rgba(22,91,67,0.22)] active:scale-[0.98]">
          Mulai 15 menit pertama
          <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
        </Button>

        <p className="mt-3.5 text-[0.92rem] text-ink-muted">
          Sudah bekerja dan mulai lelah?{" "}
          <Link
            href="/karyawan"
            className="font-semibold text-accent underline decoration-accent/40 underline-offset-4 hover:text-accent-hover"
          >
            Masuk ke jalur karyawan
          </Link>
        </p>
      </div>
    </div>
  );
}