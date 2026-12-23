import type { BriefPack, FieldId } from "@/types/jejak";

export interface TemplateInput {
  brief: BriefPack;
  liveUrl?: string;
  repoUrl?: string;
  reflection?: string;
  userName?: string;
}

interface FieldTemplateMeta {
  role: string;
  docTitle: string;
  link1Label: string;
  link2Label: string;
  link2Placeholder: string;
  hashtags: string;
  fallbackNote: string;
  fallbackLesson: string;
  emailSnippet: string;
  reviewTitle: string;
  reviewBody: string[];
}

const FIELD_TEMPLATE_META: Record<FieldId, FieldTemplateMeta> = {
  frontend: {
    role: "Frontend & Web",
    docTitle: "README.md",
    link1Label: "Live Demo",
    link2Label: "Repositori GitHub",
    link2Placeholder: "https://github.com/namamu/nama-repo",
    hashtags: "#Frontend #Portofolio #ProyekSimulasi #BelajarWeb",
    fallbackNote:
      "Merapikan tata letak agar tetap lega di layar HP kecil tanpa kehilangan keterbacaan harga dan informasi utama.",
    fallbackLesson:
      "Mulai dari rangka HTML bersih di layar HP jauh lebih cepat daripada langsung memikirkan warna dan animasi.",
    emailSnippet:
      "menyusun halaman web yang fokus pada kebutuhan pengguna dan tampilan HP",
    reviewTitle: "Cara Menjalankan di Lokal",
    reviewBody: [
      "```bash",
      "git clone <url-repositori>",
      "cd <nama-folder>",
      "npm install",
      "npm run dev",
      "```",
    ],
  },
  uiux: {
    role: "UI/UX & Desain",
    docTitle: "Studi Kasus Desain",
    link1Label: "Tautan Prototipe / PDF",
    link2Label: "File Figma / Sketsa",
    link2Placeholder: "https://www.figma.com/... atau tautan Google Drive",
    hashtags: "#UIUX #DesainProduk #Portofolio #ProyekSimulasi",
    fallbackNote:
      "Menyederhanakan alur dari terlalu banyak pilihan menjadi satu alur utama yang jelas di layar HP.",
    fallbackLesson:
      "Menggambar alur di kertas dulu menghemat banyak revisi dibanding langsung memoles warna di layar.",
    emailSnippet:
      "memetakan alur pengguna dan merancang tampilan yang mudah dipahami",
    reviewTitle: "Cara Meninjau Karya",
    reviewBody: [
      "Buka tautan desain atau PDF di atas (pastikan akses lihat saja aktif), lalu ikuti urutan layar dari masalah awal sampai aksi utama.",
    ],
  },
  data: {
    role: "Data & Spreadsheet",
    docTitle: "Ringkasan Analisis",
    link1Label: "Tautan Laporan / PDF",
    link2Label: "Google Sheets / File Data",
    link2Placeholder: "https://docs.google.com/spreadsheets/...",
    hashtags: "#AnalisisData #Spreadsheet #Portofolio #ProyekSimulasi",
    fallbackNote:
      "Membersihkan format tanggal, duplikat, dan angka yang tidak seragam sebelum membuat ringkasan atau grafik.",
    fallbackLesson:
      "Tabel ringkas yang menjawab satu pertanyaan bisnis jauh lebih berguna daripada puluhan grafik yang membingungkan.",
    emailSnippet:
      "merapikan data mentah menjadi ringkasan yang mudah dibaca untuk keputusan harian",
    reviewTitle: "Cara Meninjau Karya",
    reviewBody: [
      "Buka tautan spreadsheet (mode lihat saja). Baca tab Ringkasan terlebih dahulu sebelum memeriksa data contoh mentah.",
    ],
  },
  copywriting: {
    role: "Copywriting & Konten",
    docTitle: "Paket Naskah",
    link1Label: "Tautan Dokumen Final",
    link2Label: "Folder Draf / Referensi",
    link2Placeholder: "https://docs.google.com/document/...",
    hashtags: "#Copywriting #KontenKreatif #Portofolio #ProyekSimulasi",
    fallbackNote:
      "Memangkas kalimat pembuka yang bertele-tele supaya manfaat utama langsung terbaca dalam 3 detik pertama.",
    fallbackLesson:
      "Membaca naskah dengan suara lantang langsung membantu menemukan kalimat yang kaku atau berputar-putar.",
    emailSnippet:
      "menulis pesan produk dan promosi yang jelas, jujur, serta sesuai target pembaca",
    reviewTitle: "Cara Meninjau Karya",
    reviewBody: [
      "Baca ringkasan brief di bagian atas dokumen, lalu bandingkan pilihan headline dan naskah utama dari sudut pandang calon pembeli.",
    ],
  },
  admin: {
    role: "Admin & Operasional",
    docTitle: "Dokumen SOP & Rekap",
    link1Label: "Tautan Template Utama",
    link2Label: "Folder Google Drive / SOP",
    link2Placeholder: "https://drive.google.com/...",
    hashtags: "#Admin #Operasional #Portofolio #ProyekSimulasi",
    fallbackNote:
      "Menyeragamkan nama kolom dan status kerja supaya rekap harian lebih cepat dicari dan minim salah ketik.",
    fallbackLesson:
      "Template sederhana yang dipakai konsisten jauh lebih efektif daripada tabel rumit yang susah dipahami rekan baru.",
    emailSnippet:
      "menyusun rekap kerja, template operasional, dan SOP yang rapi serta mudah diikuti",
    reviewTitle: "Cara Meninjau Karya",
    reviewBody: [
      "Buka tautan template atau folder contoh (mode lihat saja), periksa struktur kolom pencatatan dan urutan langkah SOP dari awal sampai akhir.",
    ],
  },
};

export function getFieldTemplateMeta(fieldId: FieldId): FieldTemplateMeta {
  return FIELD_TEMPLATE_META[fieldId] ?? FIELD_TEMPLATE_META.frontend;
}

export function generateReadmeMarkdown({
  brief,
  liveUrl,
  repoUrl,
  reflection,
}: TemplateInput): string {
  const meta = getFieldTemplateMeta(brief.fieldId);
  const scopeList = brief.scopeLimit.map((item) => `- ${item}`).join("\n");
  const checkList = brief.selfCheck.map((item) => `- [ ] ${item}`).join("\n");
  const note = reflection?.trim() ? reflection.trim() : meta.fallbackNote;

  return [
    `# ${brief.businessName} (Proyek Simulasi — ${meta.role})`,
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
    `- ${meta.link1Label}: ${liveUrl?.trim() || "[tempel tautan https:// hasil karya]"}`,
    `- ${meta.link2Label}: ${repoUrl?.trim() || "[tempel tautan pendukung jika ada]"}`,
    "",
    "## Tantangan & Pembelajaran",
    note,
    "",
    "## Ceklis Evaluasi Mandiri",
    checkList,
    "",
    `## ${meta.reviewTitle}`,
    ...meta.reviewBody,
  ].join("\n");
}

export function generateLinkedInPost({
  brief,
  liveUrl,
  reflection,
}: TemplateInput): string {
  const meta = getFieldTemplateMeta(brief.fieldId);
  const lesson = reflection?.trim() ? reflection.trim() : meta.fallbackLesson;

  return [
    `Minggu ini saya menyelesaikan satu Proyek Simulasi ${meta.role} untuk ${brief.category.toLowerCase()}: ${brief.businessName}.`,
    "",
    `Masalah yang ingin saya bereskan: ${brief.coreProblem}`,
    "",
    "Supaya tidak melebar, saya membatasi ruang lingkup ke 3 bagian:",
    ...brief.scopeLimit.map((item, idx) => `${idx + 1}. ${item}`),
    "",
    `Pelajaran utama selama mengerjakan: ${lesson}`,
    "",
    `Tautan hasil simulasi: ${liveUrl?.trim() || "[tempel tautan https://]"}`,
    "",
    "Catatan: ini proyek simulasi mandiri untuk latihan & portofolio (bukan proyek klien nyata). Masukan yang membangun sangat terbuka.",
    "",
    meta.hashtags,
  ].join("\n");
}

export function generateFollowUpEmail({
  brief,
  liveUrl,
  userName,
}: TemplateInput): string {
  const meta = getFieldTemplateMeta(brief.fieldId);
  const sender = userName?.trim() || "[Nama Lengkap]";
  const link = liveUrl?.trim() || "[tautan hasil proyek]";

  return [
    `Subjek: Tindak lanjut lamaran posisi ${meta.role} — ${sender}`,
    "",
    "Halo Bapak/Ibu [Nama Recruiter / Tim Rekrutmen],",
    "",
    "Semoga dalam keadaan sehat. Saya ingin menindaklanjuti lamaran saya untuk posisi [Nama Posisi] yang dikirimkan pada [Tanggal Lamaran].",
    "",
    `Sebagai gambaran cara saya ${meta.emailSnippet}, saya melampirkan satu Proyek Simulasi terbaru (${brief.businessName} — ${brief.category}): ${link}.`,
    "",
    "Jika ada informasi tambahan yang diperlukan, saya siap berdiskusi lebih lanjut. Terima kasih atas waktu dan perhatiannya.",
    "",
    "Salam hangat,",
    sender,
    "[Tautan Portofolio / LinkedIn]",
  ].join("\n");
}