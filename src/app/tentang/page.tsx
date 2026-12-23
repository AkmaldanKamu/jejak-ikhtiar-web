import { CONTACT_EMAIL } from "@/lib/constants";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Tentang — Jejak Ikhtiar",
  description: "Latar belakang dan status pengembangan versi uji coba Jejak Ikhtiar v0.1.",
};

export default function TentangPage() {
  return (
    <article className="mx-auto w-[min(760px,100%-32px)] space-y-6 py-12 text-[0.97rem] text-ink">
      <header className="border-b border-border pb-5">
        <h1 className="mb-2 text-3xl font-extrabold tracking-tight">Tentang Jejak Ikhtiar</h1>
        <p className="text-ink-muted">Versi uji coba awal (v0.1).</p>
      </header>

      <section className="space-y-3 text-ink-muted">
        <p>
          Jejak Ikhtiar dibuat untuk membantu pencari kerja, lulusan baru, peralih karier, dan pekerja yang sedang merasa buntu agar bisa kembali bergerak lewat satu langkah kecil 15 menit—tanpa ceramah kosong dan tanpa kewajiban membuat akun.
        </p>
        <p>
          Studio 7 Hari kini mencakup lima bidang yang tidak hanya berfokus pada pemrograman:{" "}
          <strong>Frontend &amp; Web</strong>, <strong>UI/UX &amp; Desain</strong>,{" "}
          <strong>Data &amp; Spreadsheet</strong>, <strong>Copywriting &amp; Konten</strong>, serta{" "}
          <strong>Admin &amp; Operasional</strong>. Progres tiap bidang tersimpan terpisah di perangkatmu.
        </p>
        <p>
          Kisah yang tampil saat ini masih berupa contoh tampilan berlabel <code>[Contoh]</code>. Sebelum rilis publik, bagian tersebut akan diganti dengan kisah nyata yang berizin atau arsip publik bersumber jelas.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold">Kontak</h2>
        <p className="text-ink-muted">
          Masukan, laporan bug, atau permintaan hapus kisah bisa dikirim ke{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-accent underline underline-offset-4">
            {CONTACT_EMAIL}
          </a>
          . Lihat juga halaman{" "}
          <Link href="/privasi" className="text-accent underline underline-offset-4">
            Privasi
          </Link>{" "}
          dan{" "}
          <Link href="/syarat" className="text-accent underline underline-offset-4">
            Syarat
          </Link>
          .
        </p>
      </section>
    </article>
  );
}