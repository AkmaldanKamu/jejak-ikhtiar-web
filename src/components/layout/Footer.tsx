import { HEALING119_URL, HOTLINE_LABEL, HOTLINE_TEL } from "@/lib/constants";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-[#ead3a6] bg-amber-soft py-6 text-[0.92rem] text-ink">
      <div className="mx-auto w-[min(1080px,100%-32px)]">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div className="max-w-[62ch]">
            <strong>Merasa tidak sanggup atau ingin menyakiti diri?</strong> Kamu tidak harus menghadapinya sendirian. Chat WhatsApp gratis melalui{" "}
            <a
              href={HEALING119_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-accent underline underline-offset-2 hover:text-accent-hover"
            >
              healing119.id
            </a>{" "}
            atau hubungi{" "}
            <a href={HOTLINE_TEL} className="font-bold text-ink underline underline-offset-2">
              {HOTLINE_LABEL}
            </a>
            , dan kabari orang yang kamu percaya.
          </div>

          <div className="flex flex-wrap gap-4 text-sm">
            <Link href="/privasi" className="text-ink underline underline-offset-4 hover:text-accent">
              Privasi
            </Link>
            <Link href="/syarat" className="text-ink underline underline-offset-4 hover:text-accent">
              Syarat
            </Link>
            <Link href="/tentang" className="text-ink underline underline-offset-4 hover:text-accent">
              Tentang
            </Link>
          </div>
        </div>

        <p className="mt-3 text-[0.85rem] text-ink-muted">
          Catatanmu disimpan di perangkatmu. Situs ini bukan layanan psikologi maupun penjamin kerja. Server hosting tetap menerima data teknis standar seperti alamat IP saat memuat halaman.
        </p>
      </div>
    </footer>
  );
}