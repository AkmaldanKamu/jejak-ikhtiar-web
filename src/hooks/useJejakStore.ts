"use client";

import briefsJson from "@/data/briefs.json";
import {
  MAX_IMPACT_CHARS,
  MAX_IMPACT_ITEMS,
  MAX_REFLECTION_CHARS,
  STORAGE_KEY,
} from "@/lib/constants";
import {
  clearLocalState,
  createDefaultFieldProgress,
  createDefaultState,
  loadState,
  saveState,
} from "@/lib/storage";
import type {
  AgeBucket,
  BriefPack,
  FieldId,
  FieldProgress,
  IssueBucket,
  JejakState,
} from "@/types/jejak";
import { useSyncExternalStore } from "react";

const briefs = briefsJson as BriefPack[];

export interface StoreSnapshot {
  state: JejakState;
  storageOk: boolean;
  crisisModalOpen: boolean;
  softBannerOpen: boolean;
  softDismissed: boolean;
}

const SERVER_SNAPSHOT: StoreSnapshot = {
  state: createDefaultState(),
  storageOk: true,
  crisisModalOpen: false,
  softBannerOpen: false,
  softDismissed: false,
};

let clientSnapshot: StoreSnapshot | null = null;
const listeners = new Set<() => void>();
let storageListenerAttached = false;

function ensureClientSnapshot(): StoreSnapshot {
  if (clientSnapshot === null) {
    const loaded = loadState();
    clientSnapshot = {
      state: loaded.state,
      storageOk: loaded.storageOk,
      crisisModalOpen: false,
      softBannerOpen: false,
      softDismissed: false,
    };
  }
  return clientSnapshot;
}

function emit(): void {
  listeners.forEach((listener) => listener());
}

function handleStorageEvent(event: StorageEvent): void {
  if (event.key !== STORAGE_KEY && event.key !== null) return;
  const current = ensureClientSnapshot();
  const loaded = loadState();
  clientSnapshot = {
    ...current,
    state: loaded.state,
    storageOk: loaded.storageOk,
  };
  emit();
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  if (typeof window !== "undefined" && !storageListenerAttached) {
    window.addEventListener("storage", handleStorageEvent);
    storageListenerAttached = true;
  }
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0 && typeof window !== "undefined" && storageListenerAttached) {
      window.removeEventListener("storage", handleStorageEvent);
      storageListenerAttached = false;
    }
  };
}

function getSnapshot(): StoreSnapshot {
  return ensureClientSnapshot();
}

function getServerSnapshot(): StoreSnapshot {
  return SERVER_SNAPSHOT;
}

function commitState(updater: (prev: JejakState) => JejakState): void {
  const current = ensureClientSnapshot();
  const nextState = updater(current.state);
  const ok = saveState(nextState);
  clientSnapshot = {
    ...current,
    state: nextState,
    storageOk: ok,
  };
  emit();
}

function getActiveFieldProgress(state: JejakState): FieldProgress {
  return {
    briefIndex: state.briefIndex,
    currentDay: state.currentDay,
    completedDays: state.completedDays,
    day6Checks: state.day6Checks,
    projectUrl: state.projectUrl,
    reflection: state.reflection,
  };
}

function withActiveFieldProgress(
  state: JejakState,
  nextProgress: FieldProgress,
): JejakState {
  return {
    ...state,
    ...nextProgress,
    fieldProgress: {
      ...state.fieldProgress,
      [state.fieldId]: nextProgress,
    },
  };
}

function updateActiveField(
  updater: (progress: FieldProgress, state: JejakState) => FieldProgress,
): void {
  commitState((prev) => {
    const currentProgress = getActiveFieldProgress(prev);
    const nextProgress = updater(currentProgress, prev);
    return withActiveFieldProgress(prev, nextProgress);
  });
}

function makeId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `imp-${Date.now()}-${Math.floor(Math.random() * 1_000_000)}`;
}

export const jejakActions = {
  setFieldId(fieldId: FieldId): void {
    commitState((prev) => {
      if (prev.fieldId === fieldId) return prev;
      const currentSnapshot = getActiveFieldProgress(prev);
      const nextProgress =
        prev.fieldProgress[fieldId] ?? createDefaultFieldProgress();

      return {
        ...prev,
        fieldId,
        ...nextProgress,
        fieldProgress: {
          ...prev.fieldProgress,
          [prev.fieldId]: currentSnapshot,
          [fieldId]: nextProgress,
        },
      };
    });
  },

  rerollBrief(): void {
    updateActiveField((progress, prev) => {
      const pool = briefs.filter((item) => item.fieldId === prev.fieldId);
      const count = pool.length > 0 ? pool.length : briefs.length;
      if (count <= 1) return progress;

      let nextB = Math.floor(Math.random() * count);
      if (nextB === progress.briefIndex.business) {
        nextB = (nextB + 1) % count;
      }

      return {
        ...progress,
        briefIndex: { business: nextB, problem: 0 },
      };
    });
  },

  setCurrentDay(day: number): void {
    const safeDay = Math.min(7, Math.max(1, Math.trunc(day)));
    updateActiveField((progress) => ({ ...progress, currentDay: safeDay }));
  },

  toggleDayCompleted(day: number): void {
    const safeDay = Math.min(7, Math.max(1, Math.trunc(day)));
    updateActiveField((progress) => {
      const isDone = progress.completedDays.includes(safeDay);
      const completedDays = isDone
        ? progress.completedDays.filter((d) => d !== safeDay)
        : [...progress.completedDays, safeDay].sort((a, b) => a - b);

      const currentDay = !isDone && safeDay < 7 ? safeDay + 1 : progress.currentDay;
      return { ...progress, completedDays, currentDay };
    });
  },

  setDay6Check(index: 0 | 1 | 2, checked: boolean): void {
    updateActiveField((progress) => {
      const next: [boolean, boolean, boolean] = [...progress.day6Checks];
      next[index] = checked;
      return { ...progress, day6Checks: next };
    });
  },

  setProjectUrl(projectUrl: string): void {
    updateActiveField((progress) => ({
      ...progress,
      projectUrl: projectUrl.trim(),
    }));
  },

  setReflection(text: string): void {
    updateActiveField((progress) => ({
      ...progress,
      reflection: text.slice(0, MAX_REFLECTION_CHARS),
    }));
  },

  setAgeFilter(ageFilter: AgeBucket): void {
    commitState((prev) => ({ ...prev, ageFilter }));
  },

  setIssueFilter(issueFilter: IssueBucket): void {
    commitState((prev) => ({ ...prev, issueFilter }));
  },

  setBoundaryId(boundaryId: string): void {
    commitState((prev) => ({ ...prev, boundaryId }));
  },

  addImpact(rawText: string): boolean {
    const text = rawText.trim().slice(0, MAX_IMPACT_CHARS);
    if (!text) return false;
    commitState((prev) => ({
      ...prev,
      impacts: [
        {
          id: makeId(),
          text,
          createdAt: new Date().toLocaleDateString("id-ID", {
            day: "numeric",
            month: "short",
            year: "numeric",
          }),
        },
        ...prev.impacts,
      ].slice(0, MAX_IMPACT_ITEMS),
    }));
    return true;
  },

  removeImpact(id: string): void {
    commitState((prev) => ({
      ...prev,
      impacts: prev.impacts.filter((item) => item.id !== id),
    }));
  },

  setTimerEndAt(timerEndAt: number | null): void {
    commitState((prev) => ({ ...prev, timerEndAt }));
  },

  replaceState(nextState: JejakState): void {
    const current = ensureClientSnapshot();
    const ok = saveState(nextState);
    clientSnapshot = {
      ...current,
      state: nextState,
      storageOk: ok,
    };
    emit();
  },

  wipeAllData(): boolean {
    const ok = clearLocalState();
    clientSnapshot = {
      state: createDefaultState(),
      storageOk: ok,
      crisisModalOpen: false,
      softBannerOpen: false,
      softDismissed: false,
    };
    emit();
    return ok;
  },

  openCrisisModal(): void {
    const current = ensureClientSnapshot();
    if (current.crisisModalOpen) return;
    clientSnapshot = { ...current, crisisModalOpen: true };
    emit();
  },

  closeCrisisModal(): void {
    const current = ensureClientSnapshot();
    if (!current.crisisModalOpen) return;
    clientSnapshot = { ...current, crisisModalOpen: false };
    emit();
  },

  showSoftBanner(): void {
    const current = ensureClientSnapshot();
    if (current.softDismissed || current.softBannerOpen) return;
    clientSnapshot = { ...current, softBannerOpen: true };
    emit();
  },

  dismissSoftBanner(): void {
    const current = ensureClientSnapshot();
    clientSnapshot = { ...current, softBannerOpen: false, softDismissed: true };
    emit();
  },
};

export function useJejakStore() {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return {
    ...snapshot,
    actions: jejakActions,
  };
}