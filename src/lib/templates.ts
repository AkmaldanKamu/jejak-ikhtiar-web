import type { RichBriefPack } from "@/types/content-v2";

export interface TemplateInput {
  brief: RichBriefPack;
  liveUrl?: string;
  repoUrl?: string;
  reflection?: string;
  userName?: string;
}

export function generateReadmeMarkdown({
  brief,
  liveUrl,
  repoUrl,
  reflection,
}: TemplateInput): string {
  const scopeList = brief.scopeLimit.map((item) => `- ${item}`).join("\n");
  const checkList = brief.selfCheck.map((item) => `- [ ] ${item}`).join("\n");
  const note = reflection?.trim()
    ? reflection.trim()
    : "Merapikan tata letak agar tetap lega di layar HP kecil tanpa kehilangan keterbacaan harga dan informasi utama.";

  return [
    `# ${brief.businessName} (Proyek Simulasi)`,
    "",
    "> **Status:** Proyek simulasi mandiri untuk portofolio belajar, bukan proyek klien berbayar.",
    "",
    "## Ringkasan Masalah",
    brief.summary,
    "",
    `- **Kategori:** ${brief.category} (${brief.cityContext})`,
    `- **Target pengguna:** ${brief.targetUser}`,
    `- **Masalah utama:** ${brief.coreProblem}`,
    "",
    "## Ruang Lingkup (MVP)",
    scopeList,
    "",
    "## Tautan",
    `- Live Demo: ${liveUrl?.trim() || "[tempel tautan https:// hasil deploy]"}`,
    `- Repositori: ${repoUrl?.trim() || "[tempel tautan GitHub]"}`,
    "",
    "## Tantangan & Pembelajaran",
    note,
    "",
    "## Ceklis Evaluasi Mandiri",
    checkList,
    "",
    "## Cara Menjalankan di Lokal",
    "```bash",
    "git clone <url-repositori>",
    "cd <nama-folder>",
    "npm install",
    "npm run dev",
    "```",
  ].join("\n");
}

export function generateLinkedInPost({
  brief,
  liveUrl,
  reflection,
}: TemplateInput): string {
  const lesson = reflection?.trim()
    ? reflection.trim()
    : "Mulai dari rangka HTML bersih di layar HP jauh lebih cepat daripada langsung memikirkan warna dan animasi.";

  return [
    `Minggu ini saya menyelesaikan satu Proyek Simulasi sederhana untuk ${brief.category.toLowerCase()}: ${brief.businessName}.`,
    "",
    `Masalah yang ingin saya pecahkan: ${brief.coreProblem}`,
    "",
    "Supaya tidak melebar, saya membatasi ruang lingkup hanya ke 3 bagian:",
    ...brief.scopeLimit.map((item, idx) => `${idx + 1}. ${item}`),
    "",
    `Pelajaran utama selama mengerjakan: ${lesson}`,
    "",
    `Tautan hasil simulasi: ${liveUrl?.trim() || "[tempel link live]"}`,
    "",
    "Catatan: ini proyek simulasi mandiri untuk latihan & portofolio (bukan proyek klien nyata). Masukan teknis untuk tampilan HP maupun struktur kodenya sangat terbuka.",
    "",
    "#Frontend #Portofolio #ProyekSimulasi #BelajarWeb",
  ].join("\n");
}

export function generateFollowUpEmail({
  brief,
  liveUrl,
  userName,
}: TemplateInput): string {
  const sender = userName?.trim() || "[Nama Lengkap]";
  const link = liveUrl?.trim() || "[tautan live proyek]";

  return [
    "Subjek: Tindak lanjut lamaran posisi Frontend — [Nama Anda]",
    "",
    "Halo Bapak/Ibu [Nama Recruiter / Tim Rekrutmen],",
    "",
    "Semoga dalam keadaan sehat. Saya ingin menindaklanjuti lamaran saya untuk posisi [Nama Posisi] yang dikirimkan pada [Tanggal Lamaran].",
    "",
    `Sebagai gambaran tambahan mengenai cara saya menyusun halaman yang fokus pada kebutuhan pengguna dan tampilan HP, saya juga melampirkan satu Proyek Simulasi terbaru (${brief.businessName} — ${brief.category}): ${link}.`,
    "",
    "Jika ada informasi tambahan yang diperlukan, saya dengan senang hati siap berdiskusi. Terima kasih atas waktu dan perhatiannya.",
    "",
    "Salam hangat,",
    sender,
    "[Tautan GitHub / LinkedIn]",
  ].join("\n");
}