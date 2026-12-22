import type { ButtonHTMLAttributes } from "react";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type ButtonSize = "md" | "sm";

const BASE_CLASSES = "btn gap-2 font-bold transition-transform active:scale-[0.98]";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: "btn-primary",
  secondary:
    "btn-outline border-base-300 bg-base-100 text-base-content hover:border-base-content hover:bg-base-200 hover:text-base-content",
  ghost:
    "btn-ghost text-ink-muted underline underline-offset-4 hover:bg-transparent hover:text-base-content",
  danger: "btn-outline btn-error hover:text-error-content",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  md: "",
  sm: "btn-sm",
};

export function buttonClassName(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  extra = "",
): string {
  return `${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${extra}`.trim();
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClassName(variant, size, className)}
      {...props}
    />
  );
}