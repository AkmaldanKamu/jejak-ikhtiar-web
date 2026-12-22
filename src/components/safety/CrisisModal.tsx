"use client";

import { Button, buttonClassName } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { useJejakStore } from "@/hooks/useJejakStore";
import { HEALING119_URL, HOTLINE_LABEL, HOTLINE_TEL } from "@/lib/constants";

export function CrisisModal() {
  const { crisisModalOpen, actions } = useJejakStore();

  return (
    <Modal
      open={crisisModalOpen}
      onClose={actions.closeCrisisModal}
      titleId="crisis-modal-title"
    >
      <h2 id="crisis-modal-title" className="mb-2.5 text-xl font-extrabold tracking-tight text-ink">
        Kamu tidak harus menghadapi ini sendirian
      </h2>
      <p className="mb-3 text-[0.96rem] text-ink">
        Sepertinya kamu sedang melewati masa yang sangat berat. Kita jeda dulu rencana karyanya—keselamatanmu jauh lebih penting sekarang.
      </p>
      <p className="mb-5 text-sm text-ink-muted">
        Layanan <strong>healing119.id</strong> dari Kemenkes menyediakan pertolongan pertama psikologis gratis tanpa registrasi (bukan terapi klinis jangka panjang). Cek jam layanan aktif langsung di situsnya; jika koneksi sedang sulit, datangi Puskesmas terdekat.
      </p>
      <div className="flex flex-col gap-2.5">
        <a
          href={HEALING119_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClassName("primary", "md", "w-full")}
        >
          Buka healing119.id (Chat WhatsApp)
        </a>
        <a
          href={HOTLINE_TEL}
          className={buttonClassName("secondary", "md", "w-full")}
        >
          Telepon {HOTLINE_LABEL}
        </a>
        <Button variant="ghost" onClick={actions.closeCrisisModal} className="w-full">
          Kembali ke halaman
        </Button>
      </div>
    </Modal>
  );
}