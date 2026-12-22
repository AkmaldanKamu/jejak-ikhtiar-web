import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Syarat Penggunaan — Jejak Ikhtiar",
  description: "Batasan tanggung jawab, status proyek simulasi, dan atribusi sumber konten Jejak Ikhtiar.",
};

export default function SyaratPage() {
  return (
    <article className="mx-auto w-[min(760px,100%-32px)] space-y-6 py-12 text-[0.97rem] text-ink">
      <header className="border-b border-border pb-5">
        <h1 className="mb-2 text-3xl font-extrabold tracking-tight">Syarat &amp; batasan penggunaan</h1>
        <p className="text-ink-muted">Ringkasan jujur tentang apa yang bisa dan tidak bisa diberikan platform ini.</p>
      </header>

      <section className="space-y-2">
        <h2 className="text-lg font-bold">1. Bukan layanan psikologi atau medis</h2>
        <p className="text-ink-muted">
          Jejak Ikhtiar adalah panduan belajar dan manajemen aksi mandiri, bukan layanan terapi, diagnosis, maupun konseling psikologis klinis. Untuk kondisi krisis, gunakan layanan resmi seperti <strong>healing119.id</strong> / <strong>119 ext 8</strong> atau tenaga kesehatan terdekat.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold">2. Bukan penjamin diterima kerja</h2>
        <p className="text-ink-muted">
          Menyelesaikan 7 hari di Studio membantu kamu memiliki satu bukti karya simulasi dan draf studi kasus yang lebih rapi, namun tidak menjamin panggilan wawancara maupun penerimaan kerja.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold">3. Label Proyek Simulasi &amp; kerahasiaan kantor</h2>
        <p className="text-ink-muted">
          Karya yang dihasilkan dari brief acak wajib diberi label <strong>Proyek Simulasi</strong> dan tidak boleh diklaim sebagai proyek klien berbayar. Di jalur karyawan, jangan memasukkan data rahasia perusahaan, nama klien internal, atau kata sandi.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold">4. Atribusi konten ayat</h2>
        <p className="text-ink-muted">
          Teks Al-Qur&apos;an dan terjemahan bahasa Indonesia berasal dari Kementerian Agama RI melalui EQuran.id (salinan lokal dengan opsi pembaruan langsung). Tidak untuk diperjualbelikan.
        </p>
      </section>
    </article>
  );
}