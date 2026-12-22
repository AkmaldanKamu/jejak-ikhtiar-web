"use client";

import { Button } from "@/components/ui/Button";
import { useJejakStore } from "@/hooks/useJejakStore";
import { useSystemTimer } from "@/hooks/useSystemTimer";
import { AlarmClock } from "lucide-react";
import type { CSSProperties } from "react";

const FOCUS_SECONDS = 25 * 60;

type CountdownStyle = CSSProperties & {
  "--value": number;
  "--digits": number;
};

export function FocusTimer() {
  const { state, actions } = useJejakStore();
  const timer = useSystemTimer(state.timerEndAt, FOCUS_SECONDS);

  const mins = Math.floor(timer.remainingSeconds / 60);
  const secs = timer.remainingSeconds % 60;

  const minStyle: CountdownStyle = { "--value": mins, "--digits": 2 };
  const secStyle: CountdownStyle = { "--value": secs, "--digits": 2 };

  return (
    <div className="card border border-base-300 bg-base-100">
      <div className="card-body p-6">
        <h2 className="flex items-center gap-2 font-display text-[1.2rem] font-semibold text-base-content">
          <AlarmClock className="h-5 w-5 text-primary" strokeWidth={1.9} />
          Jeda fokus &amp; rehat (25 menit)
        </h2>
        <p className="text-[0.88rem] text-ink-muted">
          Dihitung dari jam sistem agar tetap akurat walau tab pindah ke latar belakang. Gunakan jeda untuk peregangan atau persiapan sholat.
        </p>

        <div
          role="timer"
          aria-label={`Sisa waktu ${timer.formatted}`}
          className="my-2 flex items-center gap-1 font-mono text-4xl font-bold text-base-content"
        >
          <span className="countdown">
            <span style={minStyle}>{mins}</span>
          </span>
          <span>:</span>
          <span className="countdown">
            <span style={secStyle}>{secs}</span>
          </span>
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
          <p role="status" className="mt-2 text-sm font-semibold text-primary">
            Sesi selesai. Tarik napas sebentar, minum air, atau ambil waktu sholat.
          </p>
        )}
      </div>
    </div>
  );
}