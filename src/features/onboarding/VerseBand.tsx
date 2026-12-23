"use client";

import versesJson from "@/data/verses.json";
import type { VerseContext, VerseEntry } from "@/types/jejak";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";

const allVerses = versesJson as VerseEntry[];
const ROTATE_INTERVAL_MS = 11_000;
const FADE_DURATION_MS = 320;

function subscribeReducedMotion(listener: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", listener);
  return () => mq.removeEventListener("change", listener);
}

function getReducedMotionSnapshot(): boolean {
  if (typeof window === "undefined") return true;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot(): boolean {
  return true;
}

export interface VerseBandProps {
  context?: VerseContext;
  isStuck?: boolean;
}

export function VerseBand({ context = "home", isStuck = false }: VerseBandProps) {
  const effectiveContext: VerseContext = isStuck ? "stuck" : context;

  const pool = useMemo(() => {
    const matched = allVerses.filter((entry) =>
      entry.contexts?.includes(effectiveContext),
    );
    return matched.length > 0 ? matched : allVerses;
  }, [effectiveContext]);

  const [tick, setTick] = useState(0);
  const [visible, setVisible] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const fadeTimerRef = useRef<number | null>(null);

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );

  const autoRotate =
    pool.length > 1 && !isPaused && !isHovered && !reducedMotion;

  useEffect(() => {
    return () => {
      if (fadeTimerRef.current !== null) {
        window.clearTimeout(fadeTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!autoRotate) return;

    const intervalId = window.setInterval(() => {
      if (document.hidden) return;
      if (fadeTimerRef.current !== null) {
        window.clearTimeout(fadeTimerRef.current);
      }
      setVisible(false);
      fadeTimerRef.current = window.setTimeout(() => {
        setTick((prev) => (prev + 1) % pool.length);
        setVisible(true);
        fadeTimerRef.current = null;
      }, FADE_DURATION_MS);
    }, ROTATE_INTERVAL_MS);

    return () => window.clearInterval(intervalId);
  }, [autoRotate, pool.length]);

  const activeIndex = tick % pool.length;
  const current = pool[activeIndex] ?? pool[0];
  if (!current) return null;

  const hasArabicText =
    current.arabic.trim().length > 0 && !current.arabic.trim().startsWith("[");

  function switchTo(nextIndex: number) {
    if (pool.length <= 1) return;
    if (fadeTimerRef.current !== null) {
      window.clearTimeout(fadeTimerRef.current);
    }
    setVisible(false);
    fadeTimerRef.current = window.setTimeout(() => {
      setTick((nextIndex + pool.length) % pool.length);
      setVisible(true);
      fadeTimerRef.current = null;
    }, FADE_DURATION_MS);
  }

  return (
    <section
      aria-label="Pengingat dan referensi ayat"
      className="w-full border-t border-base-300 bg-base-200/70 py-14 sm:py-16"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
    >
      <div className="mx-auto w-[min(860px,100%-32px)]">
        <div className="rounded-2xl border border-base-300 bg-base-100 px-6 py-8 shadow-xs sm:px-10 sm:py-10">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-content">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                {isStuck ? "Pengingat saat mentok" : current.tag ?? "Pengingat tenang"}
              </span>
              <span className="text-xs font-semibold text-primary">
                {current.ref}
              </span>
            </div>

            {pool.length > 1 && (
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  aria-label="Ayat sebelumnya"
                  onClick={() => switchTo(activeIndex - 1)}
                  className="btn btn-circle btn-ghost btn-xs text-ink-muted hover:text-base-content"
                >
                  <ChevronLeft className="h-4 w-4" strokeWidth="{2}"/>
                </button>
                <button
                  type="button"
                  aria-label={isPaused ? "Lanjutkan pergantian otomatis" : "Jeda pergantian otomatis"}
                  aria-pressed={isPaused}
                  onClick={() => setIsPaused((prev) => !prev)}
                  className="btn btn-circle btn-ghost btn-xs text-ink-muted hover:text-base-content"
                >
                  {isPaused ? (
                    <Play className="h-3.5 w-3.5" strokeWidth="{2}"/>
                  ) : (
                    <Pause className="h-3.5 w-3.5" strokeWidth="{2}"/>
                  )}
                </button>
                <button
                  type="button"
                  aria-label="Ayat berikutnya"
                  onClick={() => switchTo(activeIndex + 1)}
                  className="btn btn-circle btn-ghost btn-xs text-ink-muted hover:text-base-content"
                >
                  <ChevronRight className="h-4 w-4" strokeWidth="{2}"/>
                </button>
              </div>
            )}
          </div>

          <div
            aria-live="polite"
            className={`space-y-4 transition-all duration-300 ease-out ${
              visible ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"
            }`}
          >
            {hasArabicText && (
              <p
                lang="ar"
                dir="rtl"
                className="text-right font-serif text-[clamp(1.45rem,3vw,2.05rem)] leading-[1.95] text-base-content"
              >
                {current.arabic}
              </p>
            )}

            <p className="font-display text-[1.08rem] leading-relaxed text-base-content sm:text-[1.16rem]">
              {current.translation}
            </p>

            {current.themeNote && (
              <p className="border-l-2 border-primary/60 pl-3.5 text-[0.9rem] leading-relaxed text-ink-muted">
                {current.themeNote}
              </p>
            )}
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-base-300/70 pt-4">
            <p className="text-[0.78rem] text-ink-muted">
              Sumber: {current.source}
              {!current.reviewedByUstadz && (
                <span> · Draf belum direview ustadz</span>
              )}
            </p>

            {pool.length > 1 && (
              <div
                role="tablist"
                aria-label="Pilih pengingat ayat"
                className="flex items-center gap-1.5"
              >
                {pool.map((item, idx) => {
                  const selected = idx === activeIndex;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      aria-label={`Tampilkan ${item.ref}`}
                      onClick={() => switchTo(idx)}
                      className={`h-1.5 cursor-pointer rounded-full transition-all ${
                        selected
                          ? "w-6 bg-primary"
                          : "w-1.5 bg-base-300 hover:bg-primary/50"
                      }`}
                    />
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}