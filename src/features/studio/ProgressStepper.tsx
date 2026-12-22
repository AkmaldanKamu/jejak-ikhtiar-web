"use client";

import sprintDaysJson from "@/data/sprint-days.json";
import { useJejakStore } from "@/hooks/useJejakStore";
import type { SprintDay } from "@/types/jejak";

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

  return (
    <aside
      aria-label="Ringkasan progres 7 hari"
      className="rounded-xl bg-forest p-6.5 text-[#edf3ef]"
    >
      <h2 className="mb-4.5 text-xl font-extrabold tracking-tight text-white">
        Jejak 7 harimu
      </h2>

      <ol className="relative m-0 list-none p-0 before:absolute before:top-2.5 before:bottom-2.5 before:left-[11px] before:w-px before:bg-white/20">
        {sprintDays.map((day) => {
          const isDone = state.completedDays.includes(day.day);
          const isActive = !isDone && day.day === nextIncompleteDay;

          const dotClass = isDone
            ? "border-[#42b883] bg-[#42b883]"
            : isActive
              ? "border-[#f3c96b] bg-amber-accent"
              : "border-white/35 bg-forest";

          const textClass = isDone
            ? "text-[#d8ebe0]"
            : isActive
              ? "font-bold text-[#f3c96b]"
              : "text-[#b7c7be]";

          return (
            <li key={day.day} className="relative pb-4 pl-8 last:pb-0">
              <span
                aria-hidden="true"
                className={`absolute top-1 left-1 h-[15px] w-[15px] rounded-full border-2 ${dotClass}`}
              />
              <button
                type="button"
                onClick={() => {
                  actions.setCurrentDay(day.day);
                  document.getElementById("studio")?.scrollIntoView({ behavior: "smooth" });
                }}
                className={`cursor-pointer text-left text-[0.94rem] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f3c96b] ${textClass}`}
              >
                <strong>{day.short}.</strong> {day.title}
                {isDone ? " (selesai)" : ""}
              </button>
            </li>
          );
        })}
      </ol>

      <div className="mt-5.5 border-t border-white/15 pt-4.5 text-[0.88rem] text-[#b7c7be]">
        <strong className="mb-1 block text-[0.93rem] text-white">
          Contoh hasil yang kamu bawa pulang
        </strong>
        1 proyek simulasi terbit + draf studi kasus berlabel Proyek Simulasi siap dilampirkan ke GitHub atau LinkedIn.
      </div>
    </aside>
  );
}