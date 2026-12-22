import { buttonClassName } from "@/components/ui/Button";
import { HEALING119_URL, HOTLINE_LABEL, HOTLINE_TEL } from "@/lib/constants";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Butuh Bantuan? — Jejak Ikhtiar",
  description:
    "Akses pertolongan pertama psikologis gratis melalui healing119.id, telepon 119 ext 8, atau layanan kesehatan terdekat.",
};

export default function BantuanPage() {
  return (
    <div className="mx-auto w-[min(760px,100%-32px)] py-12">
      <h1 className="mb-3 text-[clamp(1.75rem,3.4vw,2.4rem)] leading-tight font-extrabold tracking-tight text-ink">
        Kamu tidak harus menghadapi ini sendirian
      </h1>
      <p className="mb-6 text-[1.02rem] text-ink-muted">
        Kalau rasanya sedang berat sekali, muncul pikiran ingin menyakiti diri, atau sekadar butuh teman bicara yang aman—berhenti dulu dari target proyekmu.
      </p>

      <div className="space-y-4 rounded-xl border border-[#ead3a6] bg-amber-soft p-6 text-ink">
        <h2 className="text-lg font-extrabold">Layanan pertolongan pertama psikologis</h2>
        <p className="text-[0.96rem]">
          Kementerian Kesehatan menyediakan layanan konseling awal gratis tanpa registrasi melalui <strong>healing119.id</strong> dan telepon <strong>{HOTLINE_LABEL}</strong>. Cek jam operasional aktif langsung di situs resminya sebelum menghubungi.
        </p>

        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href={HEALING119_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClassName("primary", "md")}
          >
            Buka healing119.id
          </a>
          <a href={HOTLINE_TEL} className={buttonClassName("secondary", "md")}>
            Telepon {HOTLINE_LABEL}
          </a>
        </div>
      </div>

      <div className="mt-8 space-y-4 text-[0.96rem] text-ink">
        <h2 className="text-lg font-bold">Alternatif saat jalur sibuk atau tanpa internet</h2>
        <ul className="list-disc space-y-2 pl-5 text-ink-muted">
          <li>Jika jalur telepon {HOTLINE_LABEL} sedang sibuk, coba gunakan fitur chat di healing119.id.</li>
          <li>Jika koneksi internet sedang bermasalah, datangi Puskesmas atau fasilitas kesehatan terdekat.</li>
          <li>Kabari satu orang yang kamu percaya—keluarga, sahabat, atau dosen/rekan dekat—agar kamu tidak sendirian.</li>
        </ul>

        <p className="pt-2 text-sm text-ink-muted">
          Catatan: Jejak Ikhtiar bukan layanan psikologi klinis dan tidak memantau pesanmu di server.{" "}
          <Link href="/" className="text-accent underline underline-offset-4">
            Kembali ke beranda
          </Link>
        </p>
      </div>
    </div>
  );
}