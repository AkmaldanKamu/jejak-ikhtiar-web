"use client";

import { GuardedTextarea } from "@/components/safety/GuardedTextarea";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import boundariesJson from "@/data/boundaries.json";
import { useJejakStore } from "@/hooks/useJejakStore";
import { detectCrisisLevel } from "@/lib/crisis";
import type { BoundaryTemplate } from "@/types/jejak";
import { MessageSquare } from "lucide-react";
import { useState } from "react";

const boundaries = boundariesJson as BoundaryTemplate[];

export function BoundaryDrafter() {
  const { state, actions } = useJejakStore();
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [status, setStatus] = useState("");

  const activeTemplate =
    boundaries.find((item) => item.id === state.boundaryId) ?? boundaries[0];
  const currentText = drafts[activeTemplate.id] ?? activeTemplate.text;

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

      <fieldset className="fieldset">
        <legend className="fieldset-legend text-[0.92rem] font-semibold text-base-content">
          Edit sesuai kebutuhan lalu salin
        </legend>
        <GuardedTextarea
          value={currentText}
          onChange={(event) => {
            const value = event.target.value;
            setDrafts((prev) => ({ ...prev, [activeTemplate.id]: value }));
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