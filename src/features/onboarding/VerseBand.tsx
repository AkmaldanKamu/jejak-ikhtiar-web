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
      className="border-y border-[#cfdbd2] bg-secondary py-11 text-center"
    >
      <div className="mx-auto w-[min(860px,100%-32px)]">
        <p
          dir="rtl"
          lang="ar"
          className="mx-auto mb-3 max-w-[760px] font-arabic text-[clamp(1.6rem,3.3vw,2.25rem)] leading-[2.15] tracking-normal text-base-content"
        >
          {activeVerse.arabic}
        </p>

        <p className="mx-auto max-w-[62ch] font-display text-[1.06rem] leading-relaxed text-base-content/90">
          “{activeVerse.translation}”
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5 text-[0.83rem] text-ink-muted">
          <span className="badge badge-soft badge-primary font-semibold">
            {activeVerse.ref}
          </span>
          <span>{activeVerse.source}</span>
          <Button
            variant="ghost"
            size="sm"
            disabled={loading}
            onClick={handleRefresh}
            className="gap-1.5 px-2 text-[0.82rem]"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
              strokeWidth={2}
            />
            {loading ? "Memuat..." : "Perbarui"}
          </Button>
        </div>

        {status && (
          <p role="status" className="mt-2 text-[0.82rem] text-primary">
            {status}
          </p>
        )}
      </div>
    </section>
  );
}