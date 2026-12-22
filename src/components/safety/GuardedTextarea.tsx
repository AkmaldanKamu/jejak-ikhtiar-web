"use client";

import { jejakActions } from "@/hooks/useJejakStore";
import { detectCrisisLevel } from "@/lib/crisis";
import type { CrisisLevel } from "@/types/jejak";
import {
  type ChangeEvent,
  type FocusEvent,
  type TextareaHTMLAttributes,
  useEffect,
  useRef,
} from "react";

export interface GuardedTextareaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  onCrisisDetected?: (level: CrisisLevel) => void;
}

export function GuardedTextarea({
  className = "",
  onChange,
  onBlur,
  onCrisisDetected,
  ...props
}: GuardedTextareaProps) {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  function evaluate(text: string): void {
    const level = detectCrisisLevel(text);
    if (level === "severe") {
      jejakActions.openCrisisModal();
    } else if (level === "soft") {
      jejakActions.showSoftBanner();
    }
    if (level !== "none") {
      onCrisisDetected?.(level);
    }
  }

  function handleChange(event: ChangeEvent<HTMLTextAreaElement>): void {
    const value = event.target.value;
    if (timerRef.current !== null) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => evaluate(value), 250);
    onChange?.(event);
  }

  function handleBlur(event: FocusEvent<HTMLTextAreaElement>): void {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    evaluate(event.target.value);
    onBlur?.(event);
  }

  return (
    <textarea
      onChange={handleChange}
      onBlur={handleBlur}
      className={`mt-1.5 min-h-24 w-full resize-y rounded-lg border border-[#cfc9bc] bg-surface px-3 py-2.5 text-[0.95rem] text-ink focus:border-accent focus:outline-2 focus:outline-accent/25 ${className}`.trim()}
      {...props}
    />
  );
}