"use client";

import { Button } from "@/components/ui/Button";
import { useJejakStore } from "@/hooks/useJejakStore";
import { HEALING119_URL, HOTLINE_LABEL } from "@/lib/constants";

export function SoftBanner() {
  const { softBannerOpen, storageOk, actions } = useJejakStore();

  return (
    <>
      {softBannerOpen && (
        <div role="status" className="border-b border-[#ead3a6] bg-warning py-2.5">
          <div className="mx-auto w-[min(1080px,100%-32px)]">
            <div className="alert alert-soft alert-warning justify-between border-0 bg-transparent p-0 text-sm text-amber-text">
              <span>
                Lagi berat banget ya? Kalau butuh teman bicara, layanan konselor gratis tersedia di{" "}
                <a
                  href={HEALING119_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold underline underline-offset-2"
                >
                  healing119.id
                </a>{" "}
                atau telepon <strong>{HOTLINE_LABEL}</strong>.
              </span>
              <Button variant="secondary" size="sm" onClick={actions.dismissSoftBanner}>
                Tutup
              </Button>
            </div>
          </div>
        </div>
      )}

      {!storageOk && (
        <div role="alert" className="border-b border-[#f0c2c2] bg-danger-bg py-2.5">
          <div className="mx-auto w-[min(1080px,100%-32px)]">
            <div className="alert alert-soft alert-error border-0 bg-transparent p-0 text-sm text-error">
              <span>
                Browser ini membatasi penyimpanan lokal (sering terjadi di browser dalam aplikasi). Buka di browser utama atau unduh cadangan progres secara berkala.
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}