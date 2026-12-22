import Link from "next/link";

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-bg/95 backdrop-blur-sm">
      <div className="mx-auto flex w-[min(1080px,100%-32px)] flex-wrap items-center justify-between gap-4 py-3.5">
        <Link
          href="/"
          className="text-lg font-extrabold tracking-tight text-ink no-underline"
        >
          Jejak Ikhtiar
        </Link>

        <nav
          aria-label="Navigasi utama"
          className="flex flex-wrap items-center gap-5 text-[0.94rem]"
        >
          <Link
            href="/#kisah"
            className="text-ink underline decoration-accent/35 underline-offset-4 hover:text-accent"
          >
            Kisah
          </Link>
          <Link
            href="/#studio"
            className="text-ink underline decoration-accent/35 underline-offset-4 hover:text-accent"
          >
            Jejak 7 hari
          </Link>
          <Link
            href="/karyawan"
            className="text-ink underline decoration-accent/35 underline-offset-4 hover:text-accent"
          >
            Jalur karyawan
          </Link>
          <Link
            href="/bantuan"
            className="font-semibold text-amber-text underline decoration-amber-text/50 underline-offset-4 hover:opacity-80"
          >
            Butuh bantuan?
          </Link>
        </nav>
      </div>
    </header>
  );
}