"use client";

import sprintDaysJson from "@/data/sprint-days.json";
import { useJejakStore } from "@/hooks/useJejakStore";
import type { SprintDay } from "@/types/jejak";
import { CircleCheck } from "lucide-react";

const sprintDays = sprintDaysJson as SprintDay[];

export function ProgressStepper() {
  const { state, actions } = useJejakStore();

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
      className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#1d342a] via-forest to-[#111e19] p-6.5 text-[#edf3ef] shadow-[0_18px_45px_rgba(21,36,30,0.22)]"
    >
      <div className="mb-3 flex items-baseline justify-between gap-3">
        <h2 className="font-display text-[1.35rem] font-semibold tracking-tight text-white">
          Jejak 7 harimu
        </h2>
        <span className="text-xs font-semibold tracking-wide text-[#f3c96b]">
          {completedCount}/7 selesai
        </span>
      </div>

      <div
        aria-hidden="true"
        className="mb-5 h-1.5 w-full overflow-hidden rounded-full bg-white/12"
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#42b883] to-[#f3c96b] transition-[width] duration-300 ease-out"
          style={{ width: `${percent}%` }}
        />
      </div>

      <ol className="relative m-0 list-none p-0 before:absolute before:top-2.5 before:bottom-2.5 before:left-[11px] before:w-px before:bg-white/18">
        {sprintDays.map((day) => {
          const isDone = state.completedDays.includes(day.day);
          const isActive = !isDone && day.day === nextIncompleteDay;

          const textClass = isDone
            ? "text-[#d8ebe0]"
            : isActive
              ? "font-bold text-[#f3c96b]"
              : "text-[#b7c7be]";

          return (
            <li key={day.day} className="relative pb-4 pl-8 last:pb-0">
              {isDone ? (
                <CircleCheck
                  aria-hidden="true"
                  className="absolute top-[2px] left-[2px] h-[19px] w-[19px] rounded-full bg-forest text-[#42b883]"
                  strokeWidth={2.2}
                />
              ) : (
                <span
                  aria-hidden="true"
                  className={`absolute top-1 left-1 h-[15px] w-[15px] rounded-full border-2 ${
                    isActive
                      ? "border-[#f3c96b] bg-amber-accent shadow-[0_0_0_4px_rgba(201,138,28,0.18)]"
                      : "border-white/30 bg-forest"
                  }`}
                />
              )}

              <button
                type="button"
                onClick={() => {
                  actions.setCurrentDay(day.day);
                  document.getElementById("studio")?.scrollIntoView({ behavior: "smooth" });
                }}
                className={`cursor-pointer text-left text-[0.94rem] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f3c96b] ${textClass}`}
              >
                <strong className="font-semibold">{day.short}.</strong> {day.title}
              </button>
            </li>
          );
        })}
      </ol>

      <div className="mt-5.5 border-t border-white/12 pt-4.5 text-[0.87rem] leading-relaxed text-[#b7c7be]">
        <strong className="mb-1 block text-[0.92rem] text-white">
          Hasil yang kamu bawa pulang
        </strong>
        1 proyek simulasi terbit + draf studi kasus berlabel Proyek Simulasi siap dilampirkan ke GitHub atau LinkedIn.
      </div>
    </aside>
  );
}