"use client";

import { Button, buttonClassName } from "@/components/ui/Button";
import { useJejakStore } from "@/hooks/useJejakStore";
import { buildBackupJson, parseBackupJson } from "@/lib/backup";
import { MAX_BACKUP_BYTES } from "@/lib/constants";
import { type ChangeEvent, useState } from "react";

export function DataControls() {
  const { state, actions } = useJejakStore();
  const [includeFreeText, setIncludeFreeText] = useState(false);
  const [status, setStatus] = useState<{ text: string; isError: boolean }>({
    text: "",
    isError: false,
  });

  function handleExport() {
    const json = buildBackupJson(state, includeFreeText);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "jejak-ikhtiar-cadangan.json";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setStatus({
      text: includeFreeText
        ? "Cadangan lengkap (termasuk catatan bebas) diunduh."
        : "Cadangan progres (tanpa catatan bebas) diunduh.",
      isError: false,
    });
  }

  async function handleImport(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    if (file.size > MAX_BACKUP_BYTES) {
      setStatus({ text: "Ukuran berkas melebihi batas aman.", isError: true });
      return;
    }

    const raw = await file.text();
    const result = parseBackupJson(raw);
    if (!result.ok) {
      setStatus({ text: result.error, isError: true });
      return;
    }

    actions.replaceState(result.state);
    setStatus({ text: "Cadangan berhasil dipulihkan.", isError: false });
  }

  function handleWipe() {
    const confirmed = window.confirm(
      "Hapus seluruh progres, tautan karya, dan catatan lokal dari perangkat ini?",
    );
    if (!confirmed) return;
    actions.wipeAllData();
    setStatus({ text: "Semua jejak lokal sudah dihapus.", isError: false });
  }

  return (
    <div className="mt-6 border-t border-base-300 pt-4.5">
      <div className="flex flex-wrap items-center justify-between gap-4 text-sm">
        <label className="label cursor-pointer gap-2 whitespace-normal text-ink-muted">
          <input
            type="checkbox"
            checked={includeFreeText}
            onChange={(event) => setIncludeFreeText(event.target.checked)}
            className="checkbox checkbox-sm checkbox-primary"
          />
          <span>
            Sertakan catatan bebas saat unduh cadangan (Jangan centang di perangkat orang lain)
          </span>
        </label>

        <div className="flex flex-wrap items-center gap-2">
          <Button variant="secondary" size="sm" onClick={handleExport}>
            Unduh cadangan (.json)
          </Button>
          <label className={buttonClassName("secondary", "sm", "cursor-pointer")}>
            Impor cadangan
            <input
              type="file"
              accept="application/json,.json"
              onChange={handleImport}
              className="sr-only"
            />
          </label>
          <Button variant="danger" size="sm" onClick={handleWipe}>
            Hapus jejak lokal
          </Button>
        </div>
      </div>

      {status.text && (
        <p
          role="status"
          className={`mt-2.5 text-sm ${status.isError ? "text-error" : "text-primary"}`}
        >
          {status.text}
        </p>
      )}
    </div>
  );
}