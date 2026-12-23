"use client";

import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { Reveal } from "@/components/ui/Reveal";
import fieldsJson from "@/data/fields.json";
import { VerseBand } from "@/features/onboarding/VerseBand";
import { DayWorkspace } from "@/features/studio/DayWorkspace";
import { ProgressStepper } from "@/features/studio/ProgressStepper";
import { useJejakStore } from "@/hooks/useJejakStore";
import type { FieldId, FieldOption } from "@/types/jejak";
import {
  ArrowRight,
  ChartColumn,
  ClipboardList,
  CodeXml,
  Palette,
  PenLine,
} from "lucide-react";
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

export function StudioPageClient() {
  const { state, actions } = useJejakStore();
  const [isStuck, setIsStuck] = useState(false);

  const activeField = fields.find((f) => f.id === state.fieldId) ?? fields[0];
  const completedCount = state.completedDays.length;

  let nextDay = 7;
  for (let d = 1; d <= 7; d++) {
    if (!state.completedDays.includes(d)) {
      nextDay = d;
      break;
    }
  }

  function handleJumpToDay() {
    actions.setCurrentDay(nextDay);
    document.getElementById("studio")?.scrollIntoView({ behavior: "smooth" });
  }

  const ctaLabel =
    completedCount === 7
      ? "Lihat ringkasan Hari 7"
      : completedCount > 0
        ? `Lanjut Hari ${nextDay}`
        : "Mulai 15 menit pertama";

  return (
    <>
      <section className="mx-auto grid w-[min(1080px,100%-32px)] grid-cols-1 items-start gap-8 py-10 lg:grid-cols-[1.08fr_0.92fr] lg:py-12">
        <div className="space-y-5 lg:pt-2">
          <div>
            <p className="mb-2 text-xs font-bold tracking-[0.08em] uppercase text-primary">
              Studio 7 Hari · Tanpa akun
            </p>
            <h1 className="mb-3 font-display text-[clamp(2rem,4vw,3rem)] leading-[1.08] font-semibold tracking-tight text-base-content">
              Satu bukti karya simulasi
            </h1>
            <p className="max-w-[50ch] text-[0.98rem] leading-relaxed text-ink-muted">
              Untuk pencari kerja, lulusan baru, maupun peralih karier dari berbagai bidang—bukan hanya pemrograman. Progres tiap bidang tersimpan terpisah di perangkatmu dan tidak di-reset kalau sempat bolong.
            </p>
          </div>

          <div>
            <span
              id="studio-field-label"
              className="mb-2.5 block text-[0.9rem] font-bold text-base-content"
            >
              Bidang yang dikerjakan
            </span>
            <div
              role="group"
              aria-labelledby="studio-field-label"
              className="flex flex-wrap gap-2"
            >
              {fields.map((field) => {
                const Icon = FIELD_ICONS[field.id];
                const fieldDoneCount =
                  field.id === state.fieldId
                    ? state.completedDays.length
                    : (state.fieldProgress[field.id]?.completedDays.length ?? 0);

                return (
                  <Chip
                    key={field.id}
                    active={state.fieldId === field.id}
                    disabled={!field.enabled}
                    onClick={() => {
                      if (field.enabled) {
                        actions.setFieldId(field.id);
                        setIsStuck(false);
                      }
                    }}
                  >
                    <Icon className="h-4 w-4 shrink-0" strokeWidth={1.9} />
                    {field.label}
                    {fieldDoneCount > 0 && (
                      <span className="ml-0.5 text-[0.72rem] opacity-80">
                        ({fieldDoneCount}/7)
                      </span>
                    )}
                  </Chip>
                );
              })}
            </div>
          </div>

          <div className="space-y-1 border-l-[3px] border-primary py-1 pl-4 text-[0.95rem] text-base-content">
            <strong className="block text-xs font-bold tracking-wide uppercase text-primary">
              Aksi 15 menit pertamamu
            </strong>
            <p>{activeField.firstWin}</p>
            <p className="text-[0.86rem] text-ink-muted">
              Target akhir: {activeField.deliverable}
            </p>
          </div>

          <div>
            <Button onClick={handleJumpToDay}>
              {ctaLabel}
              <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
            </Button>
          </div>
        </div>

        <ProgressStepper />
      </section>

      <DayWorkspace onStuckChange={setIsStuck} />

      <Reveal>
        <VerseBand isStuck={isStuck} />
      </Reveal>
    </>
  );
}