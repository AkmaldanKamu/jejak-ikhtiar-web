"use client";

import storiesJson from "@/data/stories.json";
import { StoryFilters } from "@/features/stories/StoryFilters";
import { useJejakStore } from "@/hooks/useJejakStore";
import { CONTACT_EMAIL } from "@/lib/constants";
import { safeExternalHref } from "@/lib/validators";
import type { StoryItem, StoryLabel } from "@/types/jejak";

const stories = storiesJson as StoryItem[];

const LABEL_MAP: Record<StoryLabel, string> = {
  contoh: "[Contoh]",
  arsip_publik: "[Arsip Publik]",
  anonim_berizin: "[Anonim Berizin]",
};

export function StoryList() {
  const { state } = useJejakStore();

  const filtered = stories.filter((story) => {
    const matchAge = state.ageFilter === "Semua" || story.age === state.ageFilter;
    const matchIssue = state.issueFilter === "Semua" || story.issue === state.issueFilter;
    return matchAge && matchIssue;
  });

  return (
    <section id="kisah" className="border-b border-border py-12">
      <div className="mx-auto w-[min(1080px,100%-32px)]">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="mb-2 text-[clamp(1.45rem,2.6vw,1.95rem)] leading-tight font-extrabold tracking-tight text-ink">
              Mereka juga pernah mentok
            </h2>
            <p className="text-[0.96rem] text-ink-muted">
              Contoh tampilan, bukan kisah nyata. Ganti dengan kisah berizin dan bersumber sebelum rilis publik.
            </p>
          </div>
          <a
            href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
              "Permintaan Hapus Kisah Jejak Ikhtiar",
            )}`}
            className="text-sm font-semibold text-ink-muted underline underline-offset-4 hover:text-ink"
          >
            Minta hapus kisah
          </a>
        </div>

        <StoryFilters />

        <div className="border-t border-border">
          {filtered.length === 0 ? (
            <p className="py-7 text-[0.95rem] text-ink-muted">
              Belum ada contoh kisah untuk kombinasi filter ini. Ubah filter umur atau masalah di atas.
            </p>
          ) : (
            filtered.map((story) => {
              const safeSourceUrl = safeExternalHref(story.sourceUrl);
              return (
                <article
                  key={story.id}
                  className="grid grid-cols-1 gap-3 border-b border-border py-5 text-[0.94rem] md:grid-cols-[175px_1fr_1fr_1fr] md:gap-5"
                >
                  <div>
                    <div className="font-bold text-ink">
                      {story.ageLabel}, {story.issue.toLowerCase()}
                    </div>
                    <div className="mt-1 text-[0.83rem] text-ink-muted">
                      {LABEL_MAP[story.label]} ·{" "}
                      {safeSourceUrl ? (
                        <a
                          href={safeSourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-accent underline underline-offset-2"
                        >
                          {story.sourceName}
                        </a>
                      ) : (
                        story.sourceName
                      )}
                    </div>
                  </div>
                  <div>
                    <strong className="mb-1 block text-ink">Titik terendah</strong>
                    <p className="text-ink-muted">{story.low}</p>
                  </div>
                  <div>
                    <strong className="mb-1 block text-ink">Proses</strong>
                    <p className="text-ink-muted">{story.process}</p>
                  </div>
                  <div>
                    <strong className="mb-1 block text-ink">Titik balik</strong>
                    <p className="text-ink-muted">{story.turn}</p>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}