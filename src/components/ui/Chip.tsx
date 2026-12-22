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
    ? "btn-primary"
    : "btn-outline border-base-300 bg-base-100 text-base-content hover:border-primary hover:bg-secondary hover:text-base-content";

  return (
    <button
      type={type}
      disabled={disabled}
      aria-pressed={active}
      className={`btn btn-sm rounded-full font-semibold transition-transform active:scale-[0.98] ${stateClasses} ${className}`.trim()}
      {...props}
    />
  );
}