"use client";

import { Chip } from "@/components/ui/Chip";
import { useJejakStore } from "@/hooks/useJejakStore";
import type { AgeBucket, IssueBucket } from "@/types/jejak";

const AGE_OPTIONS: AgeBucket[] = ["Semua", "18–21", "22–25", "26–30"];
const ISSUE_OPTIONS: IssueBucket[] = [
  "Semua",
  "Ditolak kerja",
  "Salah jurusan",
  "Usaha gagal",
];

export function StoryFilters() {
  const { state, actions } = useJejakStore();

  return (
    <div className="space-y-4">
      <div>
        <span className="mb-1.5 block text-[0.83rem] font-bold tracking-wide uppercase text-ink-muted">
          Filter umur
        </span>
        <div className="flex flex-wrap gap-2">
          {AGE_OPTIONS.map((age) => (
            <Chip
              key={age}
              active={state.ageFilter === age}
              onClick={() => actions.setAgeFilter(age)}
            >
              {age === "Semua" ? "Semua umur" : `${age} tahun`}
            </Chip>
          ))}
        </div>
      </div>

      <div>
        <span className="mb-1.5 block text-[0.83rem] font-bold tracking-wide uppercase text-ink-muted">
          Filter masalah
        </span>
        <div className="flex flex-wrap gap-2">
          {ISSUE_OPTIONS.map((issue) => (
            <Chip
              key={issue}
              active={state.issueFilter === issue}
              onClick={() => actions.setIssueFilter(issue)}
            >
              {issue === "Semua" ? "Semua masalah" : issue}
            </Chip>
          ))}
        </div>
      </div>
    </div>
  );
}