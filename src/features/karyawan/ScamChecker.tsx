"use client";

import { Bell } from "lucide-react";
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
    <div className="card border border-base-300 bg-base-100">
      <div className="card-body p-6">
        <h2 className="flex items-center gap-2 font-display text-[1.2rem] font-semibold text-base-content">
          <Bell className="h-5 w-5 text-primary" strokeWidth={1.9} />
          Cek cepat penipuan loker
        </h2>
        <p className="text-[0.88rem] text-ink-muted">
          Centang jika kamu menemukan tanda ini:
        </p>

        <ul className="m-0 list-none divide-y divide-base-300/70 p-0">
          {SCAM_SIGNS.map((label, idx) => {
            const i = idx as 0 | 1 | 2;
            return (
              <li key={label} className="py-2.5">
                <label className="label cursor-pointer items-start justify-start gap-3 whitespace-normal text-[0.93rem] text-base-content">
                  <input
                    type="checkbox"
                    checked={checked[i]}
                    onChange={() => toggle(i)}
                    className="checkbox checkbox-sm checkbox-error mt-0.5"
                  />
                  <span>{label}</span>
                </label>
              </li>
            );
          })}
        </ul>

        {count > 0 && (
          <div role="status" className="alert alert-soft alert-error mt-2 py-2.5 text-sm">
            <span>
              Waspada: {count} tanda bahaya ditemukan. Hentikan proses dan jangan kirim uang atau data sensitif.
            </span>
          </div>
        )}
      </div>
    </div>
  );
}