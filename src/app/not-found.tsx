import { buttonClassName } from "@/components/ui/Button";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto w-[min(680px,100%-32px)] py-20 text-center">
      <p className="mb-2 text-sm font-bold text-accent">404</p>
      <h1 className="mb-3 text-3xl font-extrabold tracking-tight text-ink">
        Halaman tidak ditemukan
      </h1>
      <p className="mb-6 text-ink-muted">
        Tautan yang kamu buka mungkin sudah berubah atau salah ketik. Kamu bisa kembali ke beranda untuk melanjutkan Jejak 7 harimu.
      </p>
      <Link href="/" className={buttonClassName("primary", "md")}>
        Kembali ke beranda
      </Link>
    </div>
  );
}