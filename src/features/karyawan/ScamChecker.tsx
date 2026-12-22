"use client";

import { useState } from "react";

const SCAM_SIGNS = [
  "Diminta transfer uang, deposit, atau biaya akomodasi/tes.",
  "Diminta kode OTP, foto kartu ATM, atau akses aplikasi tertentu.",
  "Wawancara hanya lewat chat tanpa profil perusahaan yang bisa dicek.",
] as const;

export function ScamChecker() {
  const [checked, setChecked] = useState<[boolean, boolean, boolean]>([
    false,
    false,
    false,
  ]);

  const count = checked.filter(Boolean).length;

  function toggle(index: 0 | 1 | 2) {
    setChecked((prev) => {
      const next: [boolean, boolean, boolean] = [...prev];
      next[index] = !next[index];
      return next;
    });
  }

  return (
    <div className="rounded-xl border border-border bg-surface p-6">
      <h2 className="mb-1.5 text-[1.12rem] font-bold text-ink">
        Cek cepat penipuan loker
      </h2>
      <p className="mb-2 text-[0.89rem] text-ink-muted">
        Centang jika kamu menemukan tanda ini:
      </p>

      <ul className="m-0 list-none divide-y divide-[#efede7] p-0">
        {SCAM_SIGNS.map((label, idx) => {
          const i = idx as 0 | 1 | 2;
          return (
            <li key={label} className="flex items-start gap-2.5 py-2.5 text-[0.93rem]">
              <input
                id={`scam-sign-${idx}`}
                type="checkbox"
                checked={checked[i]}
                onChange={() => toggle(i)}
                className="mt-1 h-[18px] w-[18px] cursor-pointer accent-accent"
              />
              <label htmlFor={`scam-sign-${idx}`} className="cursor-pointer">
                {label}
              </label>
            </li>
          );
        })}
      </ul>

      {count > 0 && (
        <p role="status" className="mt-3 text-sm font-semibold text-danger">
          Waspada: {count} tanda bahaya ditemukan. Hentikan proses dan jangan kirim uang atau data sensitif.
        </p>
      )}
    </div>
  );
}