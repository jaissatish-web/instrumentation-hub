"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/tools", label: "Tools" },
  { href: "/knowledge#measurement", label: "Measurement" },
  { href: "/knowledge#control", label: "Control" },
  { href: "/knowledge#commissioning", label: "Commissioning" },
  { href: "/knowledge", label: "Learn" },
  { href: "/about", label: "Satish" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname() || "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    pathname.startsWith(href.split("#")[0]) && !href.includes("#");

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? "glass shadow-lg shadow-black/25" : ""}`}
      style={{
        height: "72px",
        background: scrolled ? undefined : "rgba(6,11,22,0.72)",
        backdropFilter: "blur(18px) saturate(160%)",
        borderBottom: "1px solid rgba(46,76,126,0.55)",
      }}
    >
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex min-h-[48px] items-center gap-3" aria-label="Smart Instrument Hub home">
          <span
            className="flex h-10 w-10 items-center justify-center rounded-xl text-sm font-semibold"
            style={{ background: "#16223a", border: "1px solid rgba(148,163,184,.28)", color: "#5b9bff", fontFamily: "var(--font-mono)" }}
          >
            SI
          </span>
          <span>
            <span className="block text-sm font-semibold leading-tight text-[var(--color-text-primary)]" style={{ fontFamily: "var(--font-display)" }}>
              Smart Instrument Hub
            </span>
            <span className="block text-[11px] font-semibold uppercase tracking-[.12em] text-[var(--color-text-secondary)]" style={{ fontFamily: "var(--font-mono)" }}>
              Measure · Control · Commission
            </span>
          </span>
        </Link>

        <nav aria-label="Desktop" className="hidden items-center gap-1 md:flex">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={`flex min-h-[48px] items-center rounded-xl px-3 text-sm font-medium transition-colors ${
                isActive(l.href)
                  ? "bg-white/10 text-[var(--color-accent-cyan)]"
                  : "text-[var(--color-text-secondary)] hover:bg-white/5 hover:text-[var(--color-text-primary)]"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/search"
            aria-label="Search tools and articles"
            className="ml-2 flex min-h-[48px] items-center rounded-xl border border-[var(--color-border-light)] px-4 text-sm font-medium text-[var(--color-text-primary)]"
          >
            ⌕ Search
          </Link>
          <a
            href="https://www.linkedin.com/in/jaissatish/"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 flex min-h-[48px] items-center rounded-xl px-4 text-sm font-semibold text-white"
            style={{ background: "var(--color-accent-blue)" }}
          >
            in LinkedIn
          </a>
        </nav>

        <Link
          href="/search"
          aria-label="Search tools and articles"
          className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--color-border-light)] text-2xl text-[var(--color-text-primary)] active:scale-95 md:hidden"
        >
          ⌕
        </Link>
      </div>
    </header>
  );
}
