"use client";

import { Button } from "@/components/ui/Button";
import briefsJson from "@/data/briefs.json";
import fieldsJson from "@/data/fields.json";
import sprintDaysJson from "@/data/sprint-days.json";
import { BriefCard } from "@/features/studio/BriefCard";
import { CaseStudyDraft } from "@/features/studio/CaseStudyDraft";
import { DataControls } from "@/features/studio/DataControls";
import { useJejakStore } from "@/hooks/useJejakStore";
import { isSafeHttpsUrl } from "@/lib/validators";
import type { BriefBank, FieldOption, SprintDay } from "@/types/jejak";
import { useState } from "react";

const briefs = briefsJson as BriefBank;
const fields = fieldsJson as FieldOption[];
const sprintDays = sprintDaysJson as SprintDay[];

const DAY6_CHECKLIST = [
  "Tautan atau berkas bisa dibuka normal tanpa perlu login.",
  "Terdapat label jelas bahwa ini adalah Proyek Simulasi.",
  "Tidak ada data pribadi, password, atau nama klien asli di dalamnya.",
] as const;

export interface DayWorkspaceProps {
  onStuckChange?: (stuck: boolean) => void;
}

export function DayWorkspace({ onStuckChange }: DayWorkspaceProps) {
  const { state, actions } = useJejakStore();
  const [stuckOpen, setStuckOpen] = useState(false);
  const [urlDraft, setUrlDraft] = useState<{ base: string; value: string } | null>(null);
  const [urlMsg, setUrlMsg] = useState<{ text: string; isError: boolean }>({
    text: "",
    isError: false,
  });

  const activeField = fields.find((f) => f.id === state.fieldId) ?? fields[0];
  const dayInfo = sprintDays[state.currentDay - 1] ?? sprintDays[0];
  const isDone = state.completedDays.includes(dayInfo.day);

  const briefBusiness = briefs.businesses[state.briefIndex.business] ?? briefs.businesses[0];
  const briefProblem = briefs.problems[state.briefIndex.problem] ?? briefs.problems[0];

  const displayUrl =
    urlDraft && urlDraft.base === state.projectUrl ? urlDraft.value : state.projectUrl;

  let nextIncompleteDay = 7;
  for (let d = 1; d <= 7; d++) {
    if (!state.completedDays.includes(d)) {
      nextIncompleteDay = d;
      break;
    }
  }

  function updateStuck(next: boolean) {
    setStuckOpen(next);
    onStuckChange?.(next);
  }

  function handleSaveUrl() {
    const candidate = displayUrl.trim();
    if (!isSafeHttpsUrl(candidate)) {
      setUrlMsg({
        text: "Masukkan tautan valid yang diawali https:// (skema lain ditolak).",
        isError: true,
      });
      return;
    }
    actions.setProjectUrl(candidate);
    setUrlDraft(null);
    setUrlMsg({ text: "Tautan tersimpan di perangkatmu.", isError: false });
  }

  async function handleCopyPeerPrompt() {
    const linkText = state.projectUrl || "[tempel tautan]";
    const message = `Halo, boleh minta 2 menit untuk lihat proyek simulasi pertamaku di ${linkText}? Cukup kasih 1 hal yang sudah jelas dan 1 hal yang perlu diperbaiki. Makasih ya.`;
    try {
      await navigator.clipboard.writeText(message);
      setUrlMsg({ text: "Template pesan disalin.", isError: false });
    } catch {
      setUrlMsg({ text: "Gagal menyalin otomatis.", isError: true });
    }
  }

  const resumeText =
    state.completedDays.length === 7
      ? "Semua 7 langkah selesai. Kamu bisa mengunduh cadangan atau mengacak brief baru."
      : state.completedDays.length > 0
        ? `Lanjut dari Hari ${nextIncompleteDay} tanpa reset — absen beberapa hari tidak menghapus progres.`
        : "Mulai dari Hari 1 (15 menit). Absen beberapa hari tidak mereset progres.";

  return (
    <section id="studio" className="border-b border-border py-12">
      <div className="mx-auto w-[min(1080px,100%-32px)]">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="mb-2 text-[clamp(1.45rem,2.6vw,1.95rem)] leading-tight font-extrabold tracking-tight text-ink">
              Studio 7 hari
            </h2>
            <p className="text-[0.96rem] text-ink-muted">{resumeText}</p>
          </div>
          <Button variant="secondary" size="sm" onClick={actions.rerollBrief}>
            Acak brief baru
          </Button>
        </div>

        <div className="rounded-xl border border-border bg-surface p-5 sm:p-7">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
            <div role="tablist" aria-label="Pilih hari sprint" className="flex flex-wrap gap-1.5">
              {sprintDays.map((day) => {
                const selected = state.currentDay === day.day;
                const completed = state.completedDays.includes(day.day);
                const tabClass = selected
                  ? "border-forest bg-forest text-white"
                  : completed
                    ? "border-[#9ec0ae] bg-sage text-accent"
                    : "border-border bg-bg text-ink hover:border-ink";

                return (
                  <button
                    key={day.day}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => {
                      actions.setCurrentDay(day.day);
                      updateStuck(false);
                    }}
                    className={`rounded-lg border px-3 py-1.5 text-[0.85rem] font-semibold transition-colors ${tabClass}`}
                  >
                    {completed ? `${day.short} ✓` : day.short}
                  </button>
                );
              })}
            </div>
            <span className="text-sm font-bold text-accent">
              {state.completedDays.length} dari 7 selesai
            </span>
          </div>

          <div key={dayInfo.day} className="motion-safe:animate-fade-in">
            <h3 className="mb-2 text-[1.12rem] font-bold text-ink">
              {dayInfo.short}: {dayInfo.title}
            </h3>
            <p className="mb-3 text-[0.96rem] text-ink">{dayInfo.task}</p>

            {dayInfo.day <= 6 && (
              <BriefCard
                fieldLabel={activeField.label}
                business={briefBusiness}
                problem={briefProblem}
                deliverable={activeField.deliverable}
              />
            )}

            {dayInfo.day === 6 && (
              <div className="my-4 space-y-4">
              <ul className="m-0 list-none divide-y divide-[#efede7] p-0">
                {DAY6_CHECKLIST.map((label, idx) => {
                  const checkIdx = idx as 0 | 1 | 2;
                  return (
                    <li key={label} className="flex items-start gap-2.5 py-2.5 text-[0.95rem]">
                      <input
                        id={`day6-check-${idx}`}
                        type="checkbox"
                        checked={state.day6Checks[checkIdx]}
                        onChange={(event) => actions.setDay6Check(checkIdx, event.target.checked)}
                        className="mt-1 h-[18px] w-[18px] cursor-pointer accent-accent"
                      />
                      <label htmlFor={`day6-check-${idx}`} className="cursor-pointer">
                        {label}
                      </label>
                    </li>
                  );
                })}
              </ul>

              <label className="block text-[0.93rem] font-semibold text-ink">
                Tautan karya (wajib https://):
                <input
                  type="url"
                  value={displayUrl}
                  placeholder="https://github.com/namamu/proyek-simulasi"
                  onChange={(event) =>
                    setUrlDraft({ base: state.projectUrl, value: event.target.value })
                  }
                  className="mt-1.5 w-full rounded-lg border border-[#cfc9bc] bg-surface px-3 py-2.5 text-[0.95rem] text-ink focus:border-accent focus:outline-2 focus:outline-accent/25"
                />
              </label>

              <div className="flex flex-wrap items-center gap-3">
                <Button variant="secondary" size="sm" onClick={handleSaveUrl}>
                  Simpan tautan karya
                </Button>
                <Button variant="ghost" size="sm" onClick={handleCopyPeerPrompt}>
                  Salin pesan minta komentar teman (opsional)
                </Button>
              </div>

              {urlMsg.text && (
                <p
                  role="status"
                  className={`text-sm ${urlMsg.isError ? "text-danger" : "text-accent"}`}
                >
                  {urlMsg.text}
                </p>
              )}
              </div>
            )}

            {dayInfo.day === 7 && (
              <CaseStudyDraft
                fieldLabel={activeField.label}
                business={briefBusiness}
                problem={briefProblem}
                deliverable={activeField.deliverable}
              />
            )}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <Button
              variant={isDone ? "secondary" : "primary"}
              onClick={() => {
                actions.toggleDayCompleted(dayInfo.day);
                updateStuck(false);
              }}
            >
              {isDone ? "Batal tandai selesai" : `Tandai ${dayInfo.short} selesai`}
            </Button>
            <Button variant="secondary" onClick={() => updateStuck(!stuckOpen)}>
              {stuckOpen ? "Sembunyikan petunjuk" : "Lagi mentok?"}
            </Button>
          </div>

          {stuckOpen && (
            <div className="mt-3.5 space-y-2 rounded-r-lg border-l-[3px] border-amber-accent bg-amber-soft px-4 py-3.5 text-[0.94rem] text-ink motion-safe:animate-enter-soft">
              <p>
                <strong>Petunjuk kecil:</strong> {dayInfo.hint}
              </p>
              <p>
                <strong>Versi 10 menit:</strong> {dayInfo.tenMin}
              </p>
            </div>
          )}

          <DataControls />
        </div>
      </div>
    </section>
  );
}