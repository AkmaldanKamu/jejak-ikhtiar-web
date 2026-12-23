import { CONTACT_EMAIL } from "@/lib/constants";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privasi — Jejak Ikhtiar",
  description: "Penjelasan penyimpanan lokal dan batasan teknis data pada Jejak Ikhtiar v0.1.",
};

export default function PrivasiPage() {
  return (
    <article className="mx-auto w-[min(760px,100%-32px)] space-y-6 py-12 text-[0.97rem] text-ink">
      <header className="border-b border-border pb-5">
        <h1 className="mb-2 text-3xl font-extrabold tracking-tight">Catatan privasi (v0.1)</h1>
        <p className="text-ink-muted">Catatanmu disimpan di perangkatmu.</p>
      </header>

      <section className="space-y-2">
        <h2 className="text-lg font-bold">1. Seluruh pilihan bidang, progres Hari 1–7 yang tersimpan terpisah per bidang, brief acak, tautan karya, refleksi Hari 7, dan catatan dampak kerja disimpan di penyimpanan lokal browser (<code>localStorage</code>) pada perangkatmu sendiri. Jejak Ikhtiar v0.1 tidak memakai akun dan tidak memiliki database server untuk menyimpan isi catatanmu.</h2>
        <p className="text-ink-muted">
          Seluruh pilihan bidang, progres Hari 1–7, brief acak, tautan karya, refleksi Hari 7, dan catatan dampak kerja disimpan di penyimpanan lokal browser (<code>localStorage</code>) pada perangkatmu sendiri. Jejak Ikhtiar v0.1 tidak memakai akun dan tidak memiliki database server untuk menyimpan isi catatanmu.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold">2. Data teknis &amp; koneksi luar</h2>
        <p className="text-ink-muted">
          Kami sengaja tidak menulis klaim mutlak tentang anonimitas jaringan. Saat kamu membuka situs, penyedia hosting secara teknis menerima data jaringan standar (seperti alamat IP). Jika kamu menekan tombol <em>Perbarui dari EQuran.id</em>, browser menghubungi API publik <code>equran.id</code> untuk menyegarkan teks ayat.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold">3. Saringan krisis lokal</h2>
        <p className="text-ink-muted">
          Pemeriksaan kata kunci krisis pada kolom teks bebas berjalan seluruhnya di perangkatmu (client-side JavaScript). Teks yang kamu ketik tidak dikirim ke server untuk dianalisis.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold">4. Ekspor, impor, dan hapus jejak</h2>
        <p className="text-ink-muted">
          Saat mengunduh cadangan <code>.json</code> di Studio 7 hari, opsi menyertakan catatan bebas dimatikan secara bawaan agar lebih aman jika kamu memakai perangkat pinjaman. Kamu bisa menghapus seluruh data lokal kapan saja lewat tombol <strong>Hapus jejak lokal</strong>.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold">5. Kontak &amp; permintaan hapus kisah</h2>
        <p className="text-ink-muted">
          Untuk pertanyaan terkait privasi atau permintaan penurunan kisah yang dipublikasikan, hubungi{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-accent underline underline-offset-4">
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </section>
    </article>
  );
}