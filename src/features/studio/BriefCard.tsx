export interface BriefCardProps {
  fieldLabel: string;
  business: string;
  problem: string;
  deliverable: string;
}

export function BriefCard({
  fieldLabel,
  business,
  problem,
  deliverable,
}: BriefCardProps) {
  return (
    <div className="my-4 space-y-2 rounded-lg bg-bg px-4.5 py-4 text-[0.95rem] text-ink">
      <p>
        <strong>Brief proyek simulasi ({fieldLabel}):</strong> {business}.
      </p>
      <p>
        <strong>Masalah utama:</strong> {problem}.
      </p>
      <p>
        <strong>Target hasil:</strong> {deliverable}
      </p>
    </div>
  );
}