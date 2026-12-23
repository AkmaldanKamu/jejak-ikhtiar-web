"use client";

import { useSyncExternalStore } from "react";

export type PaletteId = "biru" | "hijau" | "merah";

const PALETTE_STORAGE_KEY = "jejak_ikhtiar_palette_v1";

const PALETTES: { id: PaletteId; label: string; swatch: string }[] = [
  { id: "biru", label: "Biru", swatch: "#1d568c" },
  { id: "hijau", label: "Hijau", swatch: "#1f6a4d" },
  { id: "merah", label: "Merah", swatch: "#9e2f38" },
];

const listeners = new Set<() => void>();

function isPaletteId(value: string | null): value is PaletteId {
  return value === "biru" || value === "hijau" || value === "merah";
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  const handleStorage = (event: StorageEvent) => {
    if (event.key === PALETTE_STORAGE_KEY || event.key === null) {
      listener();
    }
  };
  window.addEventListener("storage", handleStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", handleStorage);
  };
}

function getSnapshot(): PaletteId {
  try {
    const saved = window.localStorage.getItem(PALETTE_STORAGE_KEY);
    if (isPaletteId(saved)) return saved;
  } catch {
    // Abaikan jika penyimpanan diblokir
  }
  return "hijau";
}

function getServerSnapshot(): PaletteId {
  return "hijau";
}

function applyPalette(next: PaletteId): void {
  document.documentElement.dataset.palette = next;
  try {
    window.localStorage.setItem(PALETTE_STORAGE_KEY, next);
  } catch {
    // Abaikan jika penyimpanan diblokir
  }
  listeners.forEach((listener) => listener());
}

export interface PaletteSwitcherProps {
  showLabels?: boolean;
}

export function PaletteSwitcher({ showLabels = false }: PaletteSwitcherProps) {
  const active = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return (
    <div
      role="group"
      aria-label="Pilih warna tema"
      className={`inline-flex items-center gap-1.5 rounded-full border border-base-300 bg-base-100/90 ${
        showLabels ? "p-1" : "px-2 py-1"
      }`}
    >
      {PALETTES.map((item) => {
        const selected = active === item.id;

        return (
          <button
            key={item.id}
            type="button"
            title={`Tema ${item.label}`}
            aria-label={`Tema warna ${item.label}`}
            aria-pressed={selected}
            onClick={() => applyPalette(item.id)}
            className={`inline-flex cursor-pointer items-center justify-center rounded-full transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
              showLabels
                ? `gap-1.5 px-2.5 py-1 text-xs font-semibold ${
                    selected
                      ? "bg-base-200 text-base-content shadow-xs"
                      : "text-ink-muted hover:text-base-content"
                  }`
                : `h-5 w-5 ${
                    selected
                      ? "ring-2 ring-base-content ring-offset-2 ring-offset-base-100"
                      : "opacity-65 hover:scale-110 hover:opacity-100"
                  }`
            }`}
          >
            <span
              aria-hidden="true"
              className={showLabels ? "h-3 w-3 rounded-full" : "h-full w-full rounded-full"}
              style={{ backgroundColor: item.swatch }}
            />
            {showLabels && <span>{item.label}</span>}
          </button>
        );
      })}
    </div>
  );
}