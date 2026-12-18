"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { href: "/", label: "Home", icon: "⌂", match: (p: string) => p === "/" },
  { href: "/tools", label: "Tools", icon: "🧰", match: (p: string) => p.startsWith("/tools") },
  { href: "/knowledge", label: "Learn", icon: "📚", match: (p: string) => p.startsWith("/knowledge") || p.startsWith("/blog") },
  { href: "/search", label: "Search", icon: "⌕", match: (p: string) => p.startsWith("/search") },
  { href: "/about", label: "Satish", icon: "👤", match: (p: string) => p.startsWith("/about") },
];

export default function BottomNav() {
  const pathname = usePathname() || "/";
  return (
    <nav
      aria-label="Primary"
      className="md:hidden fixed left-1/2 -translate-x-1/2 z-50 grid grid-cols-5 w-[min(440px,calc(100%-24px))] rounded-3xl border border-[var(--color-border-light)] px-1 py-2 text-center shadow-2xl shadow-black/50"
      style={{
        bottom: "calc(12px + env(safe-area-inset-bottom))",
        background: "rgba(10,20,38,0.94)",
        backdropFilter: "blur(18px)",
      }}
    >
      {tabs.map((t) => {
        const active = t.match(pathname);
        return (
          <Link
            key={t.href}
            href={t.href}
            aria-current={active ? "page" : undefined}
            className={`relative flex min-h-[56px] flex-col items-center justify-center rounded-2xl text-[11px] font-medium transition-transform active:scale-95 ${
              active ? "text-[var(--color-accent-cyan)]" : "text-[var(--color-text-secondary)]"
            }`}
            style={active ? { background: "rgba(0,229,255,0.12)" } : undefined}
          >
            {active && (
              <span className="absolute top-1 h-[3px] w-8 rounded-full" style={{ background: "var(--color-accent-cyan)" }} />
            )}
            <span aria-hidden="true" className="text-[21px] leading-none">{t.icon}</span>
            <span className="mt-1">{t.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
