import type { BriefPack } from "@/types/jejak";

export interface BriefCardProps {
  fieldLabel: string;
  brief: BriefPack;
  deliverable: string;
}

export function BriefCard({
  fieldLabel,
  brief,
  deliverable,
}: BriefCardProps) {
  return (
    <div className="my-4 space-y-3 border-l-[3px] border-primary/40 bg-base-200/75 px-4.5 py-4 text-[0.94rem] text-base-content">
      <div className="flex flex-wrap items-center gap-2">
        <span className="badge badge-soft badge-primary badge-sm font-semibold">
          Proyek Simulasi · {fieldLabel}
        </span>
        <span className="text-xs font-semibold text-ink-muted">
          {brief.category} · {brief.cityContext}
        </span>
      </div>

      <div>
        <h4 className="font-display text-[1.15rem] font-semibold text-base-content">
          {brief.businessName}
        </h4>
        <p className="mt-1 text-base-content/90">{brief.summary}</p>
      </div>

      <div className="grid grid-cols-1 gap-2.5 text-[0.91rem] sm:grid-cols-2">
        <p>
          <strong>Target pengguna:</strong> {brief.targetUser}
        </p>
        <p>
          <strong>Masalah utama:</strong> {brief.coreProblem}
        </p>
      </div>

      <div>
        <strong className="mb-1 block text-[0.9rem]">Ruang lingkup MVP (maks 3 bagian):</strong>
        <ul className="list-disc space-y-1 pl-5 text-[0.9rem] text-base-content/90">
          {brief.scopeLimit.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      <p className="text-[0.9rem]">
        <strong>Target hasil:</strong> {deliverable}
      </p>

      <details className="rounded-lg border border-base-300 bg-base-100/80 px-3.5 py-2.5 text-[0.89rem]">
        <summary className="cursor-pointer font-semibold text-primary">
          Lihat contoh isi teks siap pakai (tanpa lorem ipsum)
        </summary>
        <div className="mt-2.5 space-y-2 border-t border-base-300/70 pt-2.5 text-base-content/90">
          <p>
            <strong>Headline:</strong> {brief.sampleData.headline}
          </p>
          <p>
            <strong>Subheadline:</strong> {brief.sampleData.subheadline}
          </p>
          <ul className="list-disc space-y-1 pl-5">
            {brief.sampleData.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>
            <strong>Label tombol utama:</strong> {brief.sampleData.ctaLabel}
          </p>
        </div>
      </details>
    </div>
  );
}