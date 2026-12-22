"use client";

import { Reveal } from "@/components/ui/Reveal";
import { VerseBand } from "@/features/onboarding/VerseBand";
import { DayWorkspace } from "@/features/studio/DayWorkspace";
import { ProgressStepper } from "@/features/studio/ProgressStepper";
import { useState } from "react";

export function StudioPageClient() {
  const [isStuck, setIsStuck] = useState(false);

  return (
    <>
      <section className="mx-auto grid w-[min(1080px,100%-32px)] grid-cols-1 items-start gap-8 py-10 lg:grid-cols-[1.08fr_0.92fr] lg:py-12">
        <div className="space-y-4 lg:pt-3">
          <p className="text-xs font-bold tracking-[0.08em] uppercase text-primary">
            Pintu 01 · Studio Portofolio
          </p>
          <h1 className="font-display text-[clamp(2rem,4vw,3rem)] leading-[1.08] font-semibold tracking-tight text-base-content">
            Bangun satu proyek simulasi dalam 7 hari
          </h1>
          <p className="max-w-[50ch] text-[0.98rem] leading-relaxed text-ink-muted">
            Pilih hari yang ingin kamu kerjakan di bawah. Progresmu disimpan di perangkat ini dan tidak akan tereset walau kamu sempat absen beberapa hari.
          </p>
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