"use client";

import { GuardedTextarea } from "@/components/safety/GuardedTextarea";
import { Button } from "@/components/ui/Button";
import { useJejakStore } from "@/hooks/useJejakStore";
import { CONTACT_EMAIL, MAX_REFLECTION_CHARS } from "@/lib/constants";
import { detectCrisisLevel } from "@/lib/crisis";
import { useState } from "react";

export interface CaseStudyDraftProps {
  fieldLabel: string;
  business: string;
  problem: string;
  deliverable: string;
}

export function CaseStudyDraft({
  fieldLabel,
  business,
  problem,
  deliverable,
}: CaseStudyDraftProps) {
  const { state, actions } = useJejakStore();
  const [copyStatus, setCopyStatus] = useState("");
  const [mailStatus, setMailStatus] = useState("");

  const draftText = [
    `Judul: ${business} (Proyek Simulasi — ${fieldLabel})`,
    "",
    "Status: Proyek simulasi mandiri untuk portofolio (bukan proyek klien berbayar).",
    `Masalah yang dipilih: ${problem}.`,
    `Hasil yang dibuat: ${deliverable}`,
    `Tautan karya: ${state.projectUrl || "[belum diisi di Hari 6]"}`,
    "",
    "Proses singkat: Dikerjakan bertahap 7 hari dari penentuan struktur, pembuatan versi kasar, perbaikan tampilan HP, hingga uji alur sederhana.",
    `Pelajaran / hambatan utama: ${state.reflection.trim() || "[tulis catatanmu di bawah]"}`,
  ].join("\n");

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(draftText);
      setCopyStatus("Draf studi kasus disalin.");
    } catch {
      setCopyStatus("Tidak bisa menyalin otomatis. Pilih teks lalu salin manual.");
    }
  }

  function handleMailto() {
    if (detectCrisisLevel(state.reflection) === "severe") {
      actions.openCrisisModal();
      return;
    }
    const body = encodeURIComponent(
      `Hambatan di Hari 7 (${fieldLabel}):\n${state.reflection.slice(0, 600)}`,
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      "Masukan Hari 7 Jejak Ikhtiar",
    )}&body=${body}`;
    setMailStatus("Membuka aplikasi email.");
  }

  return (
    <div className="my-4 space-y-4">
      <fieldset className="fieldset">
        <legend className="fieldset-legend text-[0.93rem] font-semibold text-base-content">
          Draf studi kasus (siap disalin ke GitHub/LinkedIn)
        </legend>
        <textarea
          readOnly
          value={draftText}
          className="textarea min-h-[195px] w-full resize-y border-[#cfc9bc] bg-base-200/60 text-[0.94rem] text-base-content"
        />
      </fieldset>

      <div className="flex flex-wrap items-center gap-3">
        <Button size="sm" onClick={handleCopy}>
          Salin studi kasus
        </Button>
        {copyStatus && (
          <span role="status" className="text-sm text-primary">
            {copyStatus}
          </span>
        )}
      </div>

      <fieldset className="fieldset">
        <legend className="fieldset-legend text-[0.93rem] font-semibold text-base-content">
          Pertanyaan sukarela: Apa yang paling menghambat?
        </legend>
        <GuardedTextarea
          value={state.reflection}
          maxLength={MAX_REFLECTION_CHARS}
          onChange={(event) => actions.setReflection(event.target.value)}
          placeholder="Tulis jujur: di bagian mana kamu paling lambat atau ragu? (disimpan di perangkatmu)"
        />
        <p className="label whitespace-normal text-[0.83rem] text-ink-muted">
          Catatan ini tersimpan di perangkatmu. Jika ingin membagikannya ke pengelola sebagai masukan, gunakan tombol email di bawah.
        </p>
      </fieldset>

      <div className="flex flex-wrap items-center gap-3">
        <Button variant="secondary" size="sm" onClick={handleMailto}>
          Kirim masukan lewat email (opsional)
        </Button>
        {mailStatus && (
          <span role="status" className="text-sm text-primary">
            {mailStatus}
          </span>
        )}
      </div>
    </div>
  );
}