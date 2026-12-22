"use client";

import storiesJson from "@/data/stories.json";
import { StoryFilters } from "@/features/stories/StoryFilters";
import { useJejakStore } from "@/hooks/useJejakStore";
import { CONTACT_EMAIL } from "@/lib/constants";
import { safeExternalHref } from "@/lib/validators";
import type { StoryItem, StoryLabel } from "@/types/jejak";
import Image from "next/image";

const stories = storiesJson as StoryItem[];

const LABEL_MAP: Record<StoryLabel, string> = {
  contoh: "Contoh",
  arsip_publik: "Arsip Publik",
  anonim_berizin: "Anonim Berizin",
};

export function StoryList() {
  const { state } = useJejakStore();

  const filtered = stories.filter((story) => {
    const matchAge = state.ageFilter === "Semua" || story.age === state.ageFilter;
    const matchIssue = state.issueFilter === "Semua" || story.issue === state.issueFilter;
    return matchAge && matchIssue;
  });

  return (
    <section id="kisah" className="border-b border-base-300 py-14">
      <div className="mx-auto w-[min(1080px,100%-32px)]">
        <div className="mb-9 grid grid-cols-1 items-center gap-8 md:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-5">
            <div>
              <h2 className="mb-2 font-display text-[clamp(1.6rem,2.8vw,2.15rem)] leading-tight font-semibold tracking-tight text-base-content">
                Mereka juga pernah mentok
              </h2>
              <p className="max-w-[52ch] text-[0.96rem] text-ink-muted">
                Contoh tampilan, bukan kisah nyata. Ganti dengan kisah berizin dan bersumber sebelum rilis publik.{" "}
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
                    "Permintaan Hapus Kisah Jejak Ikhtiar",
                  )}`}
                  className="font-semibold text-base-content underline underline-offset-4 hover:text-primary"
                >
                  Minta hapus kisah
                </a>
              </p>
            </div>

            <StoryFilters />
          </div>

          <figure className="overflow-hidden rounded-box border border-base-300 bg-base-100">
            <div className="relative aspect-[16/10] w-full">
              <Image
                src="/images/kisah-diskusi.webp"
                alt="Dua anak muda berdiskusi tenang sambil meninjau buku catatan dan laptop di meja kayu"
                fill
                sizes="(max-width: 768px) 100vw, 420px"
                className="object-cover brightness-[0.98] contrast-[1.02]"
              />
            </div>
            <figcaption className="border-t border-base-300/70 px-3.5 py-2 text-xs text-ink-muted">
              Ilustrasi suasana diskusi — bukan potret narasumber kisah di bawah.
            </figcaption>
          </figure>
        </div>

        <div className="border-t border-base-300">
          {filtered.length === 0 ? (
            <p className="py-8 text-[0.95rem] text-ink-muted">
              Belum ada contoh kisah untuk kombinasi filter ini. Ubah filter umur atau masalah di atas.
            </p>
          ) : (
            filtered.map((story) => {
              const safeSourceUrl = safeExternalHref(story.sourceUrl);
              return (
                <article
                  key={story.id}
                  className="grid grid-cols-1 gap-4 border-b border-base-300 py-6 text-[0.94rem] md:grid-cols-[185px_1fr_1fr_1fr] md:gap-6"
                >
                  <div>
                    <div className="font-bold text-base-content">
                      {story.ageLabel}, {story.issue.toLowerCase()}
                    </div>
                    <div className="mt-2 flex flex-wrap items-center gap-2 text-[0.82rem] text-ink-muted">
                      <span className="badge badge-soft badge-sm font-semibold">
                        {LABEL_MAP[story.label]}
                      </span>
                      {safeSourceUrl ? (
                        <a
                          href={safeSourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary underline underline-offset-2"
                        >
                          {story.sourceName}
                        </a>
                      ) : (
                        <span>{story.sourceName}</span>
                      )}
                    </div>
                  </div>
                  <div>
                    <span className="mb-1 block text-xs font-bold tracking-wider uppercase text-ink-muted">
                      01 · Titik terendah
                    </span>
                    <p className="text-base-content/85">{story.low}</p>
                  </div>
                  <div>
                    <span className="mb-1 block text-xs font-bold tracking-wider uppercase text-amber-text">
                      02 · Proses
                    </span>
                    <p className="text-base-content/85">{story.process}</p>
                  </div>
                  <div>
                    <span className="mb-1 block text-xs font-bold tracking-wider uppercase text-primary">
                      03 · Titik balik
                    </span>
                    <p className="text-base-content/85">{story.turn}</p>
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