"use client";

import { useSyncExternalStore } from "react";

let currentNowMs = 0;
let intervalId: ReturnType<typeof setInterval> | null = null;
const tickListeners = new Set<() => void>();

function notifyTick(): void {
  currentNowMs = Date.now();
  tickListeners.forEach((listener) => listener());
}

function subscribeTick(listener: () => void): () => void {
  tickListeners.add(listener);
  if (intervalId === null && typeof window !== "undefined") {
    currentNowMs = Date.now();
    intervalId = window.setInterval(notifyTick, 1_000);
  }
  return () => {
    tickListeners.delete(listener);
    if (tickListeners.size === 0 && intervalId !== null) {
      clearInterval(intervalId);
      intervalId = null;
    }
  };
}

function getNowSnapshot(): number | null {
  if (currentNowMs === 0 && typeof window !== "undefined") {
    currentNowMs = Date.now();
  }
  return currentNowMs || null;
}

function getServerNowSnapshot(): number | null {
  return null;
}

function formatMmSs(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function useSystemTimer(endAt: number | null, defaultDurationSeconds = 25 * 60) {
  const nowMs = useSyncExternalStore(subscribeTick, getNowSnapshot, getServerNowSnapshot);

  if (endAt === null || nowMs === null) {
    return {
      remainingSeconds: defaultDurationSeconds,
      formatted: formatMmSs(defaultDurationSeconds),
      isRunning: false,
      isFinished: false,
    };
  }

  const diffSeconds = Math.ceil((endAt - nowMs) / 1_000);
  const remainingSeconds = Math.min(defaultDurationSeconds, Math.max(0, diffSeconds));

  return {
    remainingSeconds,
    formatted: formatMmSs(remainingSeconds),
    isRunning: diffSeconds > 0,
    isFinished: diffSeconds <= 0,
  };
}