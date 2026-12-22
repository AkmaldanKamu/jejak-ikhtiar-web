"use client";

import { GuardedTextarea } from "@/components/safety/GuardedTextarea";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import boundariesJson from "@/data/boundaries.json";
import { useJejakStore } from "@/hooks/useJejakStore";
import { detectCrisisLevel } from "@/lib/crisis";
import type { BoundaryTemplate } from "@/types/jejak";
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
      <h2 className="mb-3 text-[1.12rem] font-bold text-ink">1. Draf batas jam kerja</h2>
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

      <label className="block text-[0.93rem] font-semibold text-ink">
        Edit sesuai kebutuhan lalu salin:
        <GuardedTextarea
          value={currentText}
          onChange={(event) => {
            const value = event.target.value;
            setDrafts((prev) => ({ ...prev, [activeTemplate.id]: value }));
          }}
        />
      </label>

      <div className="mt-2.5 flex flex-wrap items-center gap-3">
        <Button size="sm" onClick={handleCopy}>
          Salin draf pesan
        </Button>
        {status && (
          <span role="status" className="text-sm text-accent">
            {status}
          </span>
        )}
      </div>
    </div>
  );
}