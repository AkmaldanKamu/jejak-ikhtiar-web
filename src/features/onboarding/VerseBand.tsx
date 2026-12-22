"use client";

import { Button } from "@/components/ui/Button";
import versesJson from "@/data/verses.json";
import { useJejakStore } from "@/hooks/useJejakStore";
import { fetchVerseFromEquran } from "@/lib/equran";
import type { VerseEntry, VerseKey } from "@/types/jejak";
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
      className="border-y border-[#d7e2da] bg-sage py-9 text-center"
    >
      <div className="mx-auto w-[min(1080px,100%-32px)]">
        <p
          dir="rtl"
          lang="ar"
          className="mx-auto mb-2.5 max-w-[780px] text-[clamp(1.45rem,3vw,2rem)] leading-[2.05] text-ink"
          style={{
            fontFamily:
              "'Amiri', 'Traditional Arabic', 'Scheherazade New', 'Noto Naskh Arabic', serif",
          }}
        >
          {activeVerse.arabic}
        </p>
        <p className="mx-auto mb-1.5 max-w-[68ch] text-[0.98rem] text-ink">
          {activeVerse.translation}
        </p>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-3 text-[0.86rem] text-ink-muted">
          <span className="font-semibold text-ink">{activeVerse.ref}</span>
          <span>{activeVerse.source}</span>
          <Button
            variant="ghost"
            size="sm"
            disabled={loading}
            onClick={handleRefresh}
            className="px-1.5 py-0.5 text-[0.84rem]"
          >
            {loading ? "Memuat..." : "Perbarui dari EQuran.id"}
          </Button>
        </div>
        {status && (
          <p role="status" className="mt-1.5 text-[0.83rem] text-accent">
            {status}
          </p>
        )}
      </div>
    </section>
  );
}