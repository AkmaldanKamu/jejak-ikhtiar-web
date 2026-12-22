"use client";

import { Button } from "@/components/ui/Button";
import { useJejakStore } from "@/hooks/useJejakStore";
import { useSystemTimer } from "@/hooks/useSystemTimer";

const FOCUS_SECONDS = 25 * 60;

export function FocusTimer() {
  const { state, actions } = useJejakStore();
  const timer = useSystemTimer(state.timerEndAt, FOCUS_SECONDS);

  return (
    <div className="rounded-xl border border-border bg-surface p-6">
      <h2 className="mb-1.5 text-[1.12rem] font-bold text-ink">
        Jeda fokus &amp; rehat (25 menit)
      </h2>
      <p className="text-[0.89rem] text-ink-muted">
        Dihitung dari jam sistem agar tetap akurat walau tab pindah ke latar belakang. Gunakan jeda untuk peregangan atau persiapan sholat.
      </p>

      <div className="my-3 text-[2.3rem] font-extrabold tracking-tight tabular-nums text-ink">
        {timer.formatted}
      </div>

      <div className="flex flex-wrap gap-2.5">
        <Button
          size="sm"
          onClick={() => actions.setTimerEndAt(Date.now() + FOCUS_SECONDS * 1_000)}
        >
          {timer.isRunning ? "Ulangi 25 menit" : "Mulai 25 menit"}
        </Button>
        <Button variant="secondary" size="sm" onClick={() => actions.setTimerEndAt(null)}>
          Reset
        </Button>
      </div>

      {timer.isFinished && (
        <p role="status" className="mt-3 text-sm font-semibold text-accent">
          Sesi selesai. Tarik napas sebentar, minum air, atau ambil waktu sholat.
        </p>
      )}
    </div>
  );
}