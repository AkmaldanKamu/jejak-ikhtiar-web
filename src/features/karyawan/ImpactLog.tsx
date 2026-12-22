"use client";

import { GuardedTextarea } from "@/components/safety/GuardedTextarea";
import { Button } from "@/components/ui/Button";
import { useJejakStore } from "@/hooks/useJejakStore";
import { MAX_IMPACT_CHARS } from "@/lib/constants";
import { detectCrisisLevel } from "@/lib/crisis";
import { NotebookPen } from "lucide-react";
import { useState } from "react";

export function ImpactLog() {
  const { state, actions } = useJejakStore();
  const [input, setInput] = useState("");
  const [status, setStatus] = useState<{ text: string; isError: boolean }>({
    text: "",
    isError: false,
  });

  function handleSave() {
    if (detectCrisisLevel(input) === "severe") {
      actions.openCrisisModal();
      return;
    }
    const saved = actions.addImpact(input);
    if (!saved) {
      setStatus({ text: "Tulis dulu satu dampak kerjamu.", isError: true });
      return;
    }
    setInput("");
    setStatus({ text: "Tersimpan di perangkatmu.", isError: false });
  }

  return (
    <div>
      <h2 className="mb-2.5 flex items-center gap-2 font-display text-[1.25rem] font-semibold text-base-content">
        <NotebookPen className="h-5 w-5 text-primary" strokeWidth={1.9} />
        2. Catat 1 dampak kerja nyata
      </h2>

      <div className="alert alert-soft alert-warning mb-3 py-2.5 text-[0.87rem] text-amber-text">
        <span>
          Jangan tulis nama klien rahasia, data keuangan internal, password, atau informasi sensitif kantor.
        </span>
      </div>

      <fieldset className="fieldset">
        <legend className="fieldset-legend text-[0.92rem] font-semibold text-base-content">
          Apa masalah yang kamu bereskan dan hasilnya? (disimpan di perangkatmu)
        </legend>
        <GuardedTextarea
          value={input}
          maxLength={MAX_IMPACT_CHARS}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Contoh: Merapikan template laporan mingguan sehingga durasi rekap turun dari 3 jam jadi 45 menit."
        />
      </fieldset>

      <div className="mt-2.5 flex flex-wrap items-center gap-3">
        <Button variant="secondary" size="sm" onClick={handleSave}>
          Simpan ke catatan
        </Button>
        {status.text && (
          <span
            role="status"
            className={`text-sm ${status.isError ? "text-error" : "text-primary"}`}
          >
            {status.text}
          </span>
        )}
      </div>

      {state.impacts.length > 0 && (
        <ul className="mt-4 list-none divide-y divide-base-300/70 border-t border-base-300 p-0">
          {state.impacts.map((item) => (
            <li
              key={item.id}
              className="flex items-start justify-between gap-3 py-3 text-[0.93rem]"
            >
              <div>
                <p className="text-base-content">{item.text}</p>
                {item.createdAt && (
                  <span className="mt-1 block text-xs text-ink-muted">{item.createdAt}</span>
                )}
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => actions.removeImpact(item.id)}
                className="shrink-0 px-2 text-xs text-error hover:text-error"
              >
                Hapus
              </Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}