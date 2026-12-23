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
import type { BriefPack, FieldId, FieldOption, SprintDay } from "@/types/jejak";
import { Check, Clock, Lightbulb, RefreshCw } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

const allBriefs = briefsJson as BriefPack[];
const fields = fieldsJson as FieldOption[];
const allSprintDays = sprintDaysJson as SprintDay[];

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
  const [stuckKey, setStuckKey] = useState<string | null>(null);
  const [urlDraft, setUrlDraft] = useState<{
    fieldId: FieldId;
    base: string;
    value: string;
  } | null>(null);
  const [urlMsg, setUrlMsg] = useState<{
    fieldId: FieldId;
    text: string;
    isError: boolean;
  } | null>(null);

  const activeField = fields.find((f) => f.id === state.fieldId) ?? fields[0];

  const fieldDays = allSprintDays
    .filter((d) => d.fieldId === state.fieldId)
    .sort((a, b) => a.day - b.day);
  const sprintDays =
    fieldDays.length > 0
      ? fieldDays
      : allSprintDays
          .filter((d) => d.fieldId === "frontend")
          .sort((a, b) => a.day - b.day);

  const fieldBriefs = allBriefs.filter((b) => b.fieldId === state.fieldId);
  const briefs = fieldBriefs.length > 0 ? fieldBriefs : allBriefs;

  const dayInfo = sprintDays[state.currentDay - 1] ?? sprintDays[0];
  const isDone = state.completedDays.includes(dayInfo.day);
  const activeBrief = briefs[state.briefIndex.business] ?? briefs[0];

  const activeDayKey = `${state.fieldId}-${dayInfo.day}`;
  const stuckOpen = stuckKey === activeDayKey;

  const displayUrl =
    urlDraft &&
    urlDraft.fieldId === state.fieldId &&
    urlDraft.base === state.projectUrl
      ? urlDraft.value
      : state.projectUrl;

  const activeUrlMsg = urlMsg && urlMsg.fieldId === state.fieldId ? urlMsg : null;

  let nextIncompleteDay = 7;
  for (let d = 1; d <= 7; d++) {
    if (!state.completedDays.includes(d)) {
      nextIncompleteDay = d;
      break;
    }
  }

  function updateStuck(next: boolean) {
    setStuckKey(next ? activeDayKey : null);
    onStuckChange?.(next);
  }

  function handleSaveUrl() {
    const candidate = displayUrl.trim();
    if (!isSafeHttpsUrl(candidate)) {
      setUrlMsg({
        fieldId: state.fieldId,
        text: "Masukkan tautan valid yang diawali https:// (skema lain ditolak).",
        isError: true,
      });
      return;
    }
    actions.setProjectUrl(candidate);
    setUrlDraft(null);
    setUrlMsg({
      fieldId: state.fieldId,
      text: "Tautan tersimpan di perangkatmu.",
      isError: false,
    });
  }

  async function handleCopyPeerPrompt() {
    const linkText = state.projectUrl || "[tempel tautan]";
    const message = `Halo, boleh minta 2 menit untuk lihat proyek simulasi pertamaku (${activeBrief.businessName}) di ${linkText}? Cukup kasih 1 hal yang sudah jelas dan 1 hal yang perlu diperbaiki. Makasih ya.`;
    try {
      await navigator.clipboard.writeText(message);
      setUrlMsg({
        fieldId: state.fieldId,
        text: "Template pesan disalin.",
        isError: false,
      });
    } catch {
      setUrlMsg({
        fieldId: state.fieldId,
        text: "Gagal menyalin otomatis.",
        isError: true,
      });
    }
  }

  const resumeText =
    state.completedDays.length === 7
      ? `7 langkah selesai (${activeField.label}).`
      : state.completedDays.length > 0
        ? `Lanjut Hari ${nextIncompleteDay} (${activeField.label}).`
        : `Mulai dari Hari 1 (${activeField.label}).`;

  const urlPlaceholder =
    state.fieldId === "frontend"
      ? "https://github.com/namamu/proyek-simulasi"
      : "https://drive.google.com/... (pastikan akses lihat saja aktif)";

  return (
    <section id="studio" className="border-b border-base-300 py-12">
      <div className="mx-auto w-[min(1080px,100%-32px)]">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="mb-1.5 font-display text-[clamp(1.6rem,2.8vw,2.15rem)] leading-tight font-semibold tracking-tight text-base-content">
              Studio 7 hari
            </h2>
            <p className="text-[0.96rem] text-ink-muted">{resumeText}</p>
          </div>
          <Button variant="secondary" size="sm" onClick={actions.rerollBrief}>
            <RefreshCw className="h-3.5 w-3.5" strokeWidth={2} />
            Acak brief baru
          </Button>
        </div>

        <div className="card overflow-hidden border border-base-300 bg-base-100">
          <figure className="relative aspect-[21/7] min-h-[140px] w-full border-b border-base-300 bg-base-200">
            <Image
              src="/images/studio-proses.webp"
              alt="Proses menyusun sketsa tata letak di samping laptop pada meja kayu dekat jendela"
              fill
              sizes="(max-width: 1080px) 100vw, 1048px"
              className="object-cover object-center brightness-[0.98] contrast-[1.02]"
            />
          </figure>

          <div className="card-body p-5 sm:p-7">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-base-300 pb-4">
              <div
                role="tablist"
                aria-label="Pilih hari sprint"
                className="tabs tabs-box flex-wrap gap-1 bg-base-200 p-1"
              >
                {sprintDays.map((day) => {
                  const selected = state.currentDay === day.day;
                  const completed = state.completedDays.includes(day.day);

                  return (
                    <button
                      key={`${day.fieldId}-${day.day}`}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => {
                        actions.setCurrentDay(day.day);
                        updateStuck(false);
                      }}
                      className={`tab tab-sm font-semibold ${
                        selected
                          ? "tab-active !bg-neutral !text-neutral-content"
                          : completed
                            ? "text-primary"
                            : "text-base-content"
                      }`}
                    >
                      {completed ? `${day.short} ✓` : day.short}
                    </button>
                  );
                })}
              </div>

              <span className="badge badge-soft badge-primary font-semibold">
                {state.completedDays.length} dari 7 selesai
              </span>
            </div>

            <div key={activeDayKey} className="space-y-4 motion-safe:animate-fade-in">
              <div>
                <div className="mb-1.5 flex flex-wrap items-center gap-2.5">
                  <h3 className="text-[1.16rem] font-bold text-base-content">
                    {dayInfo.short}: {dayInfo.title}
                  </h3>
                  <span className="badge badge-outline badge-sm gap-1 border-base-300 font-semibold text-ink-muted">
                    <Clock className="h-3 w-3" strokeWidth={2} />
                    ~{dayInfo.durationMin} menit
                  </span>
                </div>
                <p className="text-[0.96rem] text-base-content">{dayInfo.goal}</p>
              </div>

              {dayInfo.day <= 6 && (
                <BriefCard
                  fieldLabel={activeField.label}
                  brief={activeBrief}
                  deliverable={activeField.deliverable}
                />
              )}

              <div className="rounded-lg border border-base-300 bg-base-100 p-4 text-[0.93rem]">
                <strong className="mb-2 block text-base-content">Langkah hari ini:</strong>
                <ol className="list-decimal space-y-1.5 pl-5 text-base-content/90">
                  {dayInfo.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </div>

              <div className="grid grid-cols-1 gap-3 text-[0.9rem] md:grid-cols-2">
                <div className="rounded-lg bg-secondary/70 p-3.5 text-base-content">
                  <strong className="mb-1 block text-xs tracking-wide uppercase text-primary">
                    Hasil nyata hari ini
                  </strong>
                  {dayInfo.output}
                </div>
                <div className="rounded-lg bg-warning/70 p-3.5 text-base-content">
                  <strong className="mb-1 block text-xs tracking-wide uppercase text-amber-text">
                    Kesalahan yang perlu dihindari
                  </strong>
                  {dayInfo.commonMistake}
                </div>
              </div>

              <div className="text-[0.9rem] text-ink-muted">
                <strong className="text-base-content">Tanda selesai: </strong>
                {dayInfo.doneCriteria.join(" • ")}
              </div>

              {dayInfo.day === 6 && (
                <div className="my-4 space-y-4 border-t border-base-300 pt-4">
                  <ul className="m-0 list-none divide-y divide-base-300/70 p-0">
                    {DAY6_CHECKLIST.map((label, idx) => {
                      const checkIdx = idx as 0 | 1 | 2;
                      const checked = state.day6Checks[checkIdx];
                      return (
                        <li key={label} className="py-2.5">
                          <label className="label cursor-pointer items-start justify-start gap-3 whitespace-normal text-[0.95rem] text-base-content">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={(event) => actions.setDay6Check(checkIdx, event.target.checked)}
                              className="checkbox checkbox-sm checkbox-primary mt-0.5"
                            />
                            <span className={checked ? "text-ink-muted line-through" : ""}>
                              {label}
                            </span>
                          </label>
                        </li>
                      );
                    })}
                  </ul>

                  <div className="rounded-lg border border-base-300 bg-base-200/60 p-3.5 text-[0.88rem] text-base-content/90">
                    <strong className="mb-1 block text-base-content">
                      Cek khusus brief {activeBrief.businessName}:
                    </strong>
                    <ul className="list-disc space-y-1 pl-5">
                      {activeBrief.selfCheck.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <fieldset className="fieldset">
                    <legend className="fieldset-legend text-[0.93rem] font-semibold text-base-content">
                      Tautan karya (Google Drive, Figma, Sheets, Docs, atau GitHub — wajib https://)
                    </legend>
                    <input
                      type="url"
                      value={displayUrl}
                      placeholder={urlPlaceholder}
                      onChange={(event) =>
                        setUrlDraft({
                          fieldId: state.fieldId,
                          base: state.projectUrl,
                          value: event.target.value,
                        })
                      }
                      className="input w-full border-[#cfc9bc] bg-base-100 text-[0.95rem] focus:border-primary focus:outline-primary/20"
                    />
                  </fieldset>

                  <div className="flex flex-wrap items-center gap-3">
                    <Button variant="secondary" size="sm" onClick={handleSaveUrl}>
                      Simpan tautan karya
                    </Button>
                    <Button variant="ghost" size="sm" onClick={handleCopyPeerPrompt}>
                      Salin pesan minta komentar teman (opsional)
                    </Button>
                  </div>

                  {activeUrlMsg && (
                    <p
                      role="status"
                      className={`text-sm ${activeUrlMsg.isError ? "text-error" : "text-primary"}`}
                    >
                      {activeUrlMsg.text}
                    </p>
                  )}
                </div>
              )}

              {dayInfo.day === 7 && (
                <CaseStudyDraft
                  fieldLabel={activeField.label}
                  brief={activeBrief}
                />
              )}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <Button
                variant={isDone ? "secondary" : "primary"}
                onClick={() => {
                  actions.toggleDayCompleted(dayInfo.day);
                  updateStuck(false);
                }}
              >
                {!isDone && <Check className="h-4 w-4" strokeWidth={2.2} />}
                {isDone ? "Batal tandai selesai" : `Tandai ${dayInfo.short} selesai`}
              </Button>
              <Button variant="secondary" onClick={() => updateStuck(!stuckOpen)}>
                <Lightbulb className="h-4 w-4" strokeWidth={2} />
                {stuckOpen ? "Sembunyikan petunjuk" : "Lagi mentok?"}
              </Button>
            </div>

            {stuckOpen && (
              <div className="alert alert-soft alert-warning mt-4 flex-col items-start gap-2 border-l-[3px] border-l-accent text-[0.94rem] text-base-content motion-safe:animate-enter-soft">
                <span className="badge badge-sm border-[#e5c27b] bg-base-100 font-semibold text-amber-text">
                  Mode 10 menit
                </span>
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
      </div>
    </section>
  );
}