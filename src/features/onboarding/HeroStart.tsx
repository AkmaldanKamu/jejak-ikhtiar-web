"use client";

import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import fieldsJson from "@/data/fields.json";
import { useJejakStore } from "@/hooks/useJejakStore";
import type { FieldOption } from "@/types/jejak";
import Link from "next/link";

const fields = fieldsJson as FieldOption[];

export function HeroStart() {
  const { state, actions } = useJejakStore();
  const activeField = fields.find((f) => f.id === state.fieldId) ?? fields[0];

  function handleStart() {
    let nextDay = 7;
    for (let d = 1; d <= 7; d++) {
      if (!state.completedDays.includes(d)) {
        nextDay = d;
        break;
      }
    }
    actions.setCurrentDay(nextDay);
    document.getElementById("studio")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div>
      <h1 className="mb-4 text-[clamp(2rem,4.4vw,3.25rem)] leading-[1.08] font-extrabold tracking-[-0.03em] text-ink">
        Belum punya bukti karya? Buat satu, mulai 15 menit hari ini.
      </h1>
      <p className="mb-6 max-w-[52ch] text-[1.04rem] text-ink-muted">
        Untuk pencari kerja dan mahasiswa akhir. Tanpa akun. Catatanmu disimpan di perangkatmu. Kamu dapat satu langkah kecil sekarang, lalu satu proyek simulasi dalam 7 hari.
      </p>

      <div className="mb-4">
        <span id="field-label" className="mb-2.5 block text-[0.95rem] font-bold text-ink">
          1. Bidang apa yang kamu incar?
        </span>
        <div role="group" aria-labelledby="field-label" className="flex flex-wrap gap-2">
          {fields.map((field) => (
            <Chip
              key={field.id}
              active={state.fieldId === field.id}
              disabled={!field.enabled}
              onClick={() => {
                if (field.enabled) actions.setFieldId(field.id);
              }}
            >
              {field.label}
            </Chip>
          ))}
        </div>
      </div>

      <div className="my-4 border-l-[3px] border-accent py-1.5 pl-3.5 text-[0.96rem] text-ink">
        <strong className="mb-1 block">Aksi 15 menit pertamamu hari ini:</strong>
        {activeField.firstWin}
      </div>

      <Button onClick={handleStart}>Mulai 15 menit pertama</Button>

      <p className="mt-3.5 text-[0.93rem] text-ink-muted">
        Sudah bekerja dan mulai lelah?{" "}
        <Link
          href="/karyawan"
          className="text-accent underline underline-offset-4 hover:text-accent-hover"
        >
          Masuk ke jalur karyawan
        </Link>
      </p>
    </div>
  );
}