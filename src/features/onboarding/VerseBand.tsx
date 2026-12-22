"use client";

import { Button } from "@/components/ui/Button";
import versesJson from "@/data/verses.json";
import { useJejakStore } from "@/hooks/useJejakStore";
import { fetchVerseFromEquran } from "@/lib/equran";
import type { VerseEntry, VerseKey } from "@/types/jejak";
import { RefreshCw } from "lucide-react";
import { useState } from "react";

const localVerses = versesJson as Record<VerseKey, VerseEntry>;

export interface VerseBandProps {
  isStuck?: boolean;
}

export function VerseBand({ isStuck = false }: VerseBandProps) {
  const { state } = useJejakStore();
  const [liveOverrides, setLiveOverrides] = useState<Partial<Record<VerseKey, VerseEntry>>>({});
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const activeKey: VerseKey = state.completedDays.includes(7)
    ? "insyirah78"
    : isStuck
      ? "insyirah56"
      : "anjam";

  const activeVerse = liveOverrides[activeKey] ?? localVerses[activeKey];

  async function handleRefresh() {
    setLoading(true);
    setStatus("Mengambil pembaruan dari EQuran.id...");
    try {
      const updated = await fetchVerseFromEquran(localVerses[activeKey]);
      setLiveOverrides((prev) => ({ ...prev, [activeKey]: updated }));
      setStatus("Berhasil diperbarui dari EQuran.id.");
    } catch {
      setStatus("Gagal terhubung ke EQuran.id. Tetap memakai salinan lokal.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section
      aria-label="Ayat penguat"
      className="border-y border-[#d7e2da] bg-sage py-10 text-center"
    >
      <div className="mx-auto w-[min(920px,100%-32px)] rounded-2xl border border-[#d2dfd6] bg-surface/65 px-6 py-7 shadow-[0_8px_28px_rgba(23,35,29,0.04)] backdrop-blur-[2px]">
        <p
          dir="rtl"
          lang="ar"
          className="mx-auto mb-3 max-w-[760px] font-arabic text-[clamp(1.6rem,3.2vw,2.25rem)] leading-[2.15] tracking-normal text-ink"
        >
          {activeVerse.arabic}
        </p>

        <p className="mx-auto max-w-[64ch] font-display text-[1.03rem] leading-relaxed text-ink/90">
          “{activeVerse.translation}”
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5 text-[0.83rem] text-ink-muted">
          <span className="rounded-full bg-sage px-3 py-1 font-semibold text-accent">
            {activeVerse.ref}
          </span>
          <span>{activeVerse.source}</span>
          <Button
            variant="ghost"
            size="sm"
            disabled={loading}
            onClick={handleRefresh}
            className="gap-1.5 px-2 py-1 text-[0.82rem]"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
              strokeWidth={2}
            />
            {loading ? "Memuat..." : "Perbarui"}
          </Button>
        </div>

        {status && (
          <p role="status" className="mt-2 text-[0.82rem] text-accent">
            {status}
          </p>
        )}
      </div>
    </section>
  );
}