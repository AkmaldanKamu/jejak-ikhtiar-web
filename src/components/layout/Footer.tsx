import { HEALING119_URL, HOTLINE_LABEL, HOTLINE_TEL } from "@/lib/constants";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-[#ead3a6] bg-warning py-8 text-[0.92rem] text-base-content">
      <div className="mx-auto w-[min(1080px,100%-32px)]">
        <div className="footer gap-6 md:footer-horizontal md:items-start md:justify-between">
          <div className="max-w-[60ch]">
            <p>
              <strong>Merasa tidak sanggup atau ingin menyakiti diri?</strong> Kamu tidak harus menghadapinya sendirian. Chat WhatsApp gratis melalui{" "}
              <a
                href={HEALING119_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-primary underline underline-offset-2 hover:text-primary-hover"
              >
                healing119.id
              </a>{" "}
              atau hubungi{" "}
              <a href={HOTLINE_TEL} className="font-bold text-base-content underline underline-offset-2">
                {HOTLINE_LABEL}
              </a>
              , dan kabari orang yang kamu percaya.
            </p>
          </div>

          <nav className="flex flex-wrap gap-4 text-sm">
            <Link href="/privasi" className="link link-hover">
              Privasi
            </Link>
            <Link href="/syarat" className="link link-hover">
              Syarat
            </Link>
            <Link href="/tentang" className="link link-hover">
              Tentang
            </Link>
          </nav>
        </div>

        <p className="mt-4 border-t border-[#ead3a6]/80 pt-3.5 text-[0.84rem] text-ink-muted">
          Catatanmu disimpan di perangkatmu. Situs ini bukan layanan psikologi maupun penjamin kerja. Server hosting tetap menerima data teknis standar seperti alamat IP saat memuat halaman.
        </p>
      </div>
    </footer>
  );
}