"use client";

import { GuardedTextarea } from "@/components/safety/GuardedTextarea";
import { Button } from "@/components/ui/Button";
import { useJejakStore } from "@/hooks/useJejakStore";
import { CONTACT_EMAIL, MAX_REFLECTION_CHARS } from "@/lib/constants";
import { detectCrisisLevel } from "@/lib/crisis";
import {
  generateFollowUpEmail,
  generateLinkedInPost,
  generateReadmeMarkdown,
  getFieldTemplateMeta,
} from "@/lib/templates";
import type { BriefPack, FieldId } from "@/types/jejak";
import { Copy } from "lucide-react";
import { useState } from "react";

type DraftTab = "doc" | "linkedin" | "email";

export interface CaseStudyDraftProps {
  fieldLabel: string;
  brief: BriefPack;
}

export function CaseStudyDraft({ fieldLabel, brief }: CaseStudyDraftProps) {
  const { state, actions } = useJejakStore();
  const [tab, setTab] = useState<DraftTab>("doc");
  const [repoUrls, setRepoUrls] = useState<Partial<Record<FieldId, string>>>({});
  const [userName, setUserName] = useState("");
  const [copyStatus, setCopyStatus] = useState("");
  const [mailStatus, setMailStatus] = useState("");

  const meta = getFieldTemplateMeta(brief.fieldId);
  const repoUrl = repoUrls[brief.fieldId] ?? "";

  const draftTabs: { id: DraftTab; label: string; copyLabel: string }[] = [
    { id: "doc", label: meta.docTitle, copyLabel: `Salin ${meta.docTitle}` },
    { id: "linkedin", label: "LinkedIn", copyLabel: "Salin draf LinkedIn" },
    { id: "email", label: "Email follow-up", copyLabel: "Salin draf email" },
  ];

  const templateInput = {
    brief,
    liveUrl: state.projectUrl,
    repoUrl,
    reflection: state.reflection,
    userName,
  };

  const draftText =
    tab === "doc"
      ? generateReadmeMarkdown(templateInput)
      : tab === "linkedin"
        ? generateLinkedInPost(templateInput)
        : generateFollowUpEmail(templateInput);

  const activeTabMeta = draftTabs.find((t) => t.id === tab) ?? draftTabs[0];

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(draftText);
      setCopyStatus(`${activeTabMeta.label} berhasil disalin.`);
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
      `Hambatan di Hari 7 (${fieldLabel} — ${brief.businessName}):\n${state.reflection.slice(0, 600)}`,
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      "Masukan Hari 7 Jejak Ikhtiar",
    )}&body=${body}`;
    setMailStatus("Membuka aplikasi email.");
  }

  return (
    <div className="my-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[0.93rem] font-semibold text-base-content">
          Generator studi kasus ({brief.businessName})
        </span>
        <div
          role="tablist"
          aria-label="Pilih format studi kasus"
          className="tabs tabs-box bg-base-200 p-1"
        >
          {draftTabs.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              onClick={() => {
                setTab(item.id);
                setCopyStatus("");
              }}
              className={`tab tab-xs font-semibold ${
                tab === item.id
                  ? "tab-active !bg-neutral !text-neutral-content"
                  : "text-base-content"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {tab === "doc" && (
        <fieldset className="fieldset">
          <legend className="fieldset-legend text-[0.86rem] font-semibold text-base-content">
            Tautan {meta.link2Label} (opsional)
          </legend>
          <input
            type="url"
            value={repoUrl}
            onChange={(event) => {
              const value = event.target.value;
              setRepoUrls((prev) => ({ ...prev, [brief.fieldId]: value }));
            }}
            placeholder={meta.link2Placeholder}
            className="input input-sm w-full border-[#cfc9bc] bg-base-100 text-[0.92rem] focus:border-primary focus:outline-primary/20"
          />
        </fieldset>
      )}

      {tab === "email" && (
        <fieldset className="fieldset">
          <legend className="fieldset-legend text-[0.86rem] font-semibold text-base-content">
            Nama lengkap pengirim (opsional)
          </legend>
          <input
            type="text"
            value={userName}
            onChange={(event) => setUserName(event.target.value)}
            placeholder="Contoh: Budi Santoso"
            className="input input-sm w-full border-[#cfc9bc] bg-base-100 text-[0.92rem] focus:border-primary focus:outline-primary/20"
          />
        </fieldset>
      )}

      <fieldset className="fieldset">
        <legend className="fieldset-legend text-[0.86rem] font-semibold text-ink-muted">
          Pratinjau draf siap salin (berlabel Proyek Simulasi)
        </legend>
        <textarea
          readOnly
          value={draftText}
          className="textarea min-h-[240px] w-full resize-y border-[#cfc9bc] bg-base-200/60 font-mono text-[0.85rem] leading-relaxed text-base-content"
        />
      </fieldset>

      <div className="flex flex-wrap items-center gap-3">
        <Button size="sm" onClick={handleCopy}>
          <Copy className="h-3.5 w-3.5" strokeWidth={2} />
          {activeTabMeta.copyLabel}
        </Button>
        {copyStatus && (
          <span role="status" className="text-sm text-primary">
            {copyStatus}
          </span>
        )}
      </div>

      <fieldset className="fieldset border-t border-base-300/70 pt-3">
        <legend className="fieldset-legend text-[0.93rem] font-semibold text-base-content">
          Pertanyaan sukarela: Apa yang paling menghambat?
        </legend>
        <GuardedTextarea
          value={state.reflection}
          maxLength={MAX_REFLECTION_CHARS}
          onChange={(event) => actions.setReflection(event.target.value)}
          placeholder="Tulis jujur: di bagian mana kamu paling lambat atau ragu? (otomatis masuk ke draf studi kasus & LinkedIn)"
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