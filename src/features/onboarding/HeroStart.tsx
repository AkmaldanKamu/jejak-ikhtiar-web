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
    <div className="lg:pt-2">
      <p className="mb-3 text-xs font-bold tracking-[0.08em] uppercase text-primary motion-safe:animate-enter-up">
        Tanpa akun · Catatan tersimpan di perangkatmu
      </p>

      <h1 className="mb-4 font-display text-[clamp(2.15rem,4.7vw,3.4rem)] leading-[1.06] font-semibold tracking-[-0.025em] text-base-content motion-safe:animate-enter-up [animation-delay:50ms]">
        Belum punya bukti karya? Buat satu, mulai 15 menit hari ini.
      </h1>

      <p className="mb-6 max-w-[50ch] text-[1.02rem] leading-relaxed text-ink-muted motion-safe:animate-enter-up [animation-delay:100ms]">
        Untuk pencari kerja dan mahasiswa akhir. Kamu dapat satu langkah kecil sekarang, lalu satu proyek simulasi dalam 7 hari—tanpa reset kalau sempat bolong.
      </p>

      <div className="mb-5 motion-safe:animate-enter-up [animation-delay:150ms]">
        <span id="field-label" className="mb-2.5 block text-[0.93rem] font-bold text-base-content">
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
              >
                <Icon className="h-4 w-4 shrink-0" strokeWidth={1.9} />
                {field.label}
              </Chip>
            );
          })}
        </div>
      </div>

      <div className="my-5 border-l-[3px] border-primary py-1 pl-4 text-[0.96rem] text-base-content motion-safe:animate-enter-up [animation-delay:200ms]">
        <strong className="mb-0.5 block text-xs font-bold tracking-wide uppercase text-primary">
          Aksi 15 menit pertamamu hari ini
        </strong>
        {activeField.firstWin}
      </div>

      <div className="motion-safe:animate-enter-up [animation-delay:250ms]">
        <Button onClick={handleStart}>
          Mulai 15 menit pertama
          <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
        </Button>

        <p className="mt-4 text-[0.92rem] text-ink-muted">
          Sudah bekerja dan mulai lelah?{" "}
          <Link
            href="/karyawan"
            className="font-semibold text-primary underline decoration-primary/40 underline-offset-4 hover:text-primary-hover"
          >
            Masuk ke jalur karyawan
          </Link>
        </p>
      </div>
    </div>
  );
}