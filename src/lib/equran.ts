import { EQURAN_API_BASE } from "@/lib/constants";
import type { VerseEntry } from "@/types/jejak";

interface EquranAyat {
  nomorAyat: number;
  teksArab: string;
  teksIndonesia: string;
}

interface EquranSuratResponse {
  code: number;
  message: string;
  data?: {
    ayat?: EquranAyat[];
  };
}

export async function fetchVerseFromEquran(
  baseEntry: VerseEntry,
  timeoutMs = 6_000,
): Promise<VerseEntry> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(`${EQURAN_API_BASE}/surat/${baseEntry.surah}`, {
      method: "GET",
      signal: controller.signal,
    });

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }

    const payload = (await res.json()) as EquranSuratResponse;
    if (payload.code !== 200 || !Array.isArray(payload.data?.ayat)) {
      throw new Error("Respons EQuran.id tidak sesuai format.");
    }

    const selected = payload.data.ayat
      .filter((ayat) => baseEntry.ayatNumbers.includes(ayat.nomorAyat))
      .sort((a, b) => a.nomorAyat - b.nomorAyat);

    if (selected.length !== baseEntry.ayatNumbers.length) {
      throw new Error("Nomor ayat tidak ditemukan lengkap di respons API.");
    }

    return {
      ...baseEntry,
      arabic: selected.map((a) => a.teksArab.trim()).join(" "),
      translation: selected.map((a) => a.teksIndonesia.trim()).join(" "),
      source: "Kementerian Agama RI melalui EQuran.id API v2 (diperbarui langsung)",
    };
  } finally {
    clearTimeout(timeoutId);
  }
}