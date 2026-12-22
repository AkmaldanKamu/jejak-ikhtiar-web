"use client";

import { GuardedTextarea } from "@/components/safety/GuardedTextarea";
import { Button } from "@/components/ui/Button";
import { useJejakStore } from "@/hooks/useJejakStore";
import { MAX_IMPACT_CHARS } from "@/lib/constants";
import { detectCrisisLevel } from "@/lib/crisis";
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
      <h2 className="mb-2 text-[1.12rem] font-bold text-ink">
        2. Catat 1 dampak kerja nyata
      </h2>
      <p className="mb-3 rounded-lg bg-amber-soft px-3 py-2.5 text-[0.87rem] text-amber-text">
        Jangan tulis nama klien rahasia, data keuangan internal, password, atau informasi sensitif kantor.
      </p>

      <label className="block text-[0.93rem] font-semibold text-ink">
        Apa masalah yang kamu bereskan dan hasilnya? (disimpan di perangkatmu)
        <GuardedTextarea
          value={input}
          maxLength={MAX_IMPACT_CHARS}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Contoh: Merapikan template laporan mingguan sehingga durasi rekap turun dari 3 jam jadi 45 menit."
        />
      </label>

      <div className="mt-2.5 flex flex-wrap items-center gap-3">
        <Button variant="secondary" size="sm" onClick={handleSave}>
          Simpan ke catatan
        </Button>
        {status.text && (
          <span
            role="status"
            className={`text-sm ${status.isError ? "text-danger" : "text-accent"}`}
          >
            {status.text}
          </span>
        )}
      </div>

      {state.impacts.length > 0 && (
        <ul className="mt-4 list-none divide-y divide-[#efede7] border-t border-border p-0">
          {state.impacts.map((item) => (
            <li
              key={item.id}
              className="flex items-start justify-between gap-3 py-3 text-[0.93rem]"
            >
              <div>
                <p className="text-ink">{item.text}</p>
                {item.createdAt && (
                  <span className="mt-1 block text-xs text-ink-muted">{item.createdAt}</span>
                )}
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => actions.removeImpact(item.id)}
                className="shrink-0 px-2 py-1 text-xs text-danger hover:text-danger"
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