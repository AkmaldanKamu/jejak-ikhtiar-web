"use client";

import sprintDaysJson from "@/data/sprint-days.json";
import { useJejakStore } from "@/hooks/useJejakStore";
import type { SprintDay } from "@/types/jejak";
import { CircleCheck } from "lucide-react";

const allSprintDays = sprintDaysJson as SprintDay[];

export function ProgressStepper() {
  const { state, actions } = useJejakStore();

  const fieldDays = allSprintDays
    .filter((day) => day.fieldId === state.fieldId)
    .sort((a, b) => a.day - b.day);
  const sprintDays =
    fieldDays.length > 0
      ? fieldDays
      : allSprintDays
          .filter((day) => day.fieldId === "frontend")
          .sort((a, b) => a.day - b.day);

  let nextIncompleteDay = 7;
  for (let d = 1; d <= 7; d++) {
    if (!state.completedDays.includes(d)) {
      nextIncompleteDay = d;
      break;
    }
  }

  const completedCount = state.completedDays.length;
  const percent = Math.round((completedCount / 7) * 100);

  return (
    <aside
      aria-label="Ringkasan progres 7 hari"
      className="card border border-white/10 bg-neutral text-neutral-content"
    >
      <div className="card-body p-6">
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="font-display text-[1.35rem] font-semibold tracking-tight text-white">
            Jejak 7 harimu
          </h2>
          <span className="badge badge-sm border-[#f3c96b]/35 bg-[#f3c96b]/15 font-semibold text-[#f3c96b]">
            {completedCount}/7 selesai
          </span>
        </div>

        <progress
          className="progress progress-accent mt-1 mb-3 h-1.5 w-full bg-white/15"
          value={percent}
          max={100}
          aria-label="Persentase penyelesaian 7 hari"
        />

        <ul className="steps steps-vertical w-full text-left">
          {sprintDays.map((day) => {
            const isDone = state.completedDays.includes(day.day);
            const isActive = !isDone && day.day === nextIncompleteDay;

            return (
              <li
                key={`${day.fieldId}-${day.day}`}
                className={`step !min-h-10 ${
                  isDone
                    ? "step-primary"
                    : isActive
                      ? "step-accent"
                      : "before:!bg-white/15"
                }`}
              >
                <span
                  className={`step-icon !h-6 !w-6 !border-0 ${
                    isDone
                      ? "!bg-neutral text-[#42b883]"
                      : isActive
                        ? "!bg-accent !text-neutral"
                        : "!bg-white/12 !text-[#b7c7be]"
                  }`}
                >
                  {isDone ? (
                    <CircleCheck className="h-4.5 w-4.5" strokeWidth={2.2} />
                  ) : (
                    <span className="text-[0.72rem] font-bold">{day.day}</span>
                  )}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    actions.setCurrentDay(day.day);
                    document.getElementById("studio")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className={`w-full cursor-pointer py-1 text-left text-[0.92rem] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f3c96b] ${
                    isDone
                      ? "text-[#d8ebe0]"
                      : isActive
                        ? "font-bold text-[#f3c96b]"
                        : "text-[#b7c7be]"
                  }`}
                >
                  <strong className="font-semibold">{day.short}.</strong> {day.title}
                </button>
              </li>
            );
          })}
        </ul>

        <div className="divider my-1 before:bg-white/12 after:bg-white/12" />

        <p className="text-[0.86rem] leading-relaxed text-[#b7c7be]">
          <strong className="text-white">Hasil yang kamu bawa pulang:</strong> 1 bukti karya simulasi + draf studi kasus siap dilampirkan ke portofolio, dokumen lamaran, atau LinkedIn.
        </p>
      </div>
    </aside>
  );
}