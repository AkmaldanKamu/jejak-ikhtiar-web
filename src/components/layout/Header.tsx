"use client";

import { PaletteSwitcher } from "@/components/ui/PaletteSwitcher";
import { HeartHandshake, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const NAV_ITEMS = [
  { href: "/studio", label: "Studio 7 hari" },
  { href: "/karyawan", label: "Jalur karyawan" },
  { href: "/kisah", label: "Kisah" },
] as const;

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-base-300/90 bg-base-200/95 backdrop-blur-md">
      <div className="flex h-16 w-full items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="flex shrink-0 items-center gap-2.5 text-base-content no-underline"
        >
          <Image
            src="/images/logo-jejak-ikhtiar.webp"
            alt="Logo Jejak Ikhtiar"
            width={40}
            height={40}
            loading="eager"
            className="h-10 w-10 shrink-0 rounded-lg object-contain"
          />
          <span className="font-display text-xl font-semibold tracking-tight">
            Jejak Ikhtiar
          </span>
        </Link>

        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-7 text-[0.94rem] md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`transition-colors underline-offset-8 ${
                  isActive
                    ? "font-semibold text-primary underline decoration-primary decoration-2"
                    : "text-base-content/85 hover:text-primary"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <div className="hidden md:flex">
            <PaletteSwitcher />
          </div>

          <Link
            href="/bantuan"
            onClick={() => setMenuOpen(false)}
            className="btn btn-sm border-[#ead3a6] bg-warning font-semibold text-amber-text hover:border-accent hover:bg-warning"
          >
            <HeartHandshake className="h-4 w-4 shrink-0" strokeWidth={2} />
            <span className="hidden sm:inline">Butuh bantuan?</span>
            <span className="sm:hidden">Bantuan</span>
          </Link>

          <button
            type="button"
            aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="btn btn-sm btn-ghost border border-base-300 text-base-content md:hidden"
          >
            {menuOpen ? (
              <X className="h-4.5 w-4.5" strokeWidth={2} />
            ) : (
              <Menu className="h-4.5 w-4.5" strokeWidth={2} />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          aria-label="Navigasi seluler"
          className="border-t border-base-300 bg-base-100 px-5 py-3 shadow-sm md:hidden"
        >
          <div className="flex flex-col divide-y divide-base-300/60">
            {NAV_ITEMS.map((item) => {
              const isActive =
                pathname === item.href || pathname.startsWith(`${item.href}/`);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`py-3 text-[0.95rem] ${
                    isActive
                      ? "font-semibold text-primary"
                      : "text-base-content"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="flex items-center justify-between gap-3 pt-3.5 pb-1">
              <span className="text-xs font-semibold tracking-wide uppercase text-ink-muted">
                Warna tema
              </span>
              <PaletteSwitcher showLabels />
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}