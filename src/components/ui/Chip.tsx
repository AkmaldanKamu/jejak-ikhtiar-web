import type { ButtonHTMLAttributes } from "react";

export interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
}

export function Chip({
  active = false,
  className = "",
  type = "button",
  disabled = false,
  ...props
}: ChipProps) {
  const stateClasses = active
    ? "border-accent bg-accent text-white"
    : "border-border bg-surface text-ink hover:border-accent";

  return (
    <button
      type={type}
      disabled={disabled}
      aria-pressed={active}
      className={`rounded-full border px-3.5 py-2 text-[0.92rem] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50 ${stateClasses} ${className}`.trim()}
      {...props}
    />
  );
}