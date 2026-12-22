import { HeartHandshake } from "lucide-react";
import Link from "next/link";

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-base-300 bg-base-200/95 backdrop-blur-sm">
      <div className="mx-auto flex w-[min(1080px,100%-32px)] flex-wrap items-center justify-between gap-4 py-3.5">
        <Link
          href="/"
          className="font-display text-xl font-semibold tracking-tight text-base-content no-underline"
        >
          Jejak Ikhtiar
        </Link>

        <nav
          aria-label="Navigasi utama"
          className="flex flex-wrap items-center gap-5 text-[0.93rem]"
        >
          <Link
            href="/#kisah"
            className="text-base-content underline decoration-primary/35 underline-offset-4 hover:text-primary"
          >
            Kisah
          </Link>
          <Link
            href="/#studio"
            className="text-base-content underline decoration-primary/35 underline-offset-4 hover:text-primary"
          >
            Jejak 7 hari
          </Link>
          <Link
            href="/karyawan"
            className="text-base-content underline decoration-primary/35 underline-offset-4 hover:text-primary"
          >
            Jalur karyawan
          </Link>
          <Link
            href="/bantuan"
            className="btn btn-sm border-[#ead3a6] bg-warning font-semibold text-amber-text hover:border-accent hover:bg-warning"
          >
            <HeartHandshake className="h-4 w-4" strokeWidth={2} />
            Butuh bantuan?
          </Link>
        </nav>
      </div>
    </header>
  );
}