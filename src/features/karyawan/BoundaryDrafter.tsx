"use client";

import { GuardedTextarea } from "@/components/safety/GuardedTextarea";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import boundariesJson from "@/data/boundaries.json";
import { useJejakStore } from "@/hooks/useJejakStore";
import { detectCrisisLevel } from "@/lib/crisis";
import type { BoundaryTemplate, BoundaryTone } from "@/types/jejak";
import { MessageSquare } from "lucide-react";
import { useState } from "react";

const boundaries = boundariesJson as BoundaryTemplate[];

const TONE_OPTIONS: { id: BoundaryTone; label: string }[] = [
  { id: "halus", label: "Halus" },
  { id: "tegas", label: "Tegas" },
  { id: "formal", label: "Formal" },
];

export function BoundaryDrafter() {
  const { state, actions } = useJejakStore();
  const [tone, setTone] = useState<BoundaryTone>("halus");
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [status, setStatus] = useState("");

  const activeTemplate =
    boundaries.find((item) => item.id === state.boundaryId) ?? boundaries[0];
  const draftKey = `${activeTemplate.id}:${tone}`;
  const currentText = drafts[draftKey] ?? activeTemplate.tones[tone];

  async function handleCopy() {
    if (detectCrisisLevel(currentText) === "severe") {
      actions.openCrisisModal();
      return;
    }
    try {
      await navigator.clipboard.writeText(currentText);
      setStatus("Draf pesan disalin.");
    } catch {
      setStatus("Gagal menyalin otomatis. Pilih teks lalu salin manual.");
    }
  }

  return (
    <div>
      <h2 className="mb-3 flex items-center gap-2 font-display text-[1.25rem] font-semibold text-base-content">
        <MessageSquare className="h-5 w-5 text-primary" strokeWidth={1.9} />
        1. Draf batas jam kerja
      </h2>

      <div className="mb-3 flex flex-wrap gap-2">
        {boundaries.map((item) => (
          <Chip
            key={item.id}
            active={activeTemplate.id === item.id}
            onClick={() => {
              actions.setBoundaryId(item.id);
              setStatus("");
            }}
          >
            {item.label}
          </Chip>
        ))}
      </div>

      <div className="mb-3 rounded-lg border-l-[3px] border-primary/40 bg-base-200/70 px-3.5 py-2.5 text-[0.88rem] text-ink-muted">
        <p className="text-base-content">{activeTemplate.situation}</p>
        <p className="mt-1 text-[0.83rem]">
          <strong className="font-semibold text-base-content">Kapan dipakai:</strong>{" "}
          {activeTemplate.whenToUse}
        </p>
      </div>

      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <span className="text-[0.86rem] font-semibold text-base-content">
          Pilih nada pesan
        </span>
        <div
          role="tablist"
          aria-label="Pilih nada pesan"
          className="tabs tabs-box bg-base-200 p-1"
        >
          {TONE_OPTIONS.map((option) => (
            <button
              key={option.id}
              type="button"
              role="tab"
              aria-selected={tone === option.id}
              onClick={() => {
                setTone(option.id);
                setStatus("");
              }}
              className={`tab tab-xs font-semibold ${
                tone === option.id
                  ? "tab-active !bg-neutral !text-neutral-content"
                  : "text-base-content"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <fieldset className="fieldset">
        <legend className="fieldset-legend text-[0.9rem] font-semibold text-base-content">
          Edit sesuai kebutuhan lalu salin
        </legend>
        <GuardedTextarea
          value={currentText}
          onChange={(event) => {
            const value = event.target.value;
            setDrafts((prev) => ({ ...prev, [draftKey]: value }));
          }}
        />
      </fieldset>

      <div className="mt-2.5 flex flex-wrap items-center gap-3">
        <Button size="sm" onClick={handleCopy}>
          Salin draf pesan
        </Button>
        {status && (
          <span role="status" className="text-sm text-primary">
            {status}
          </span>
        )}
      </div>
    </div>
  );
}