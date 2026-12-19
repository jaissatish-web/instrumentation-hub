import Link from "next/link";

const groups = [
  {
    title: "Tools (Apps)",
    links: [
      { href: "/tools", label: "All 26 tools" },
      { href: "/tools#ma", label: "4–20 mA Signal" },
      { href: "/tools#pcal", label: "Pressure Calibrator" },
      { href: "/tools#dp", label: "DP Flow Calculator" },
      { href: "/search", label: "Search" },
    ],
  },
  {
    title: "Measurement & Control",
    links: [
      { href: "/knowledge#measurement", label: "Measurement" },
      { href: "/knowledge#control", label: "Control Systems" },
      { href: "/knowledge", label: "Learn / Study" },
      { href: "/blog", label: "Field articles" },
    ],
  },
  {
    title: "Commissioning",
    links: [
      { href: "/knowledge#commissioning", label: "Commissioning & Maintenance" },
      { href: "/tools#cl", label: "Loop Checklist" },
      { href: "/tools#fatsat", label: "FAT / SAT" },
      { href: "/tools#punch", label: "Punch List" },
    ],
  },
  {
    title: "Satish",
    links: [
      { href: "/about", label: "Portfolio" },
      { href: "https://www.linkedin.com/in/jaissatish/", label: "Ask Satish / Suggest a tool", external: true },
      { href: "https://www.linkedin.com/in/jaissatish/", label: "LinkedIn", external: true },
      { href: "https://github.com/jaissatish-web/instrumentation-hub", label: "GitHub repo", external: true },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-bg-primary)] pb-28 md:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-5">
          <div className="col-span-2 md:col-span-1">
            <div className="mb-4 flex items-center gap-3">
              <span
                className="flex h-10 w-10 items-center justify-center rounded-xl text-sm font-semibold"
                style={{ background: "#16223a", border: "1px solid rgba(148,163,184,.28)", color: "#5b9bff", fontFamily: "var(--font-mono)" }}
              >
                SI
              </span>
              <span className="text-sm font-semibold text-[var(--color-text-primary)]" style={{ fontFamily: "var(--font-display)" }}>
                Smart Instrument Hub
              </span>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-[var(--color-text-secondary)]">
              Measure. Control. Commission. Free field tools and clear learning, built by a working I&amp;C engineer.
            </p>
            <p className="mt-3 text-sm font-medium text-[var(--color-text-primary)]">
              26 tools · 21 articles · 8 learn categories · 15+ years field experience
            </p>
          </div>
          {groups.map((g) => (
            <nav key={g.title} aria-label={g.title}>
              <h2 className="mb-3 text-[11px] font-semibold uppercase tracking-[.12em] text-[var(--color-accent-cyan)]" style={{ fontFamily: "var(--font-mono)" }}>
                {g.title}
              </h2>
              <ul className="space-y-1">
                {g.links.map((l) => (
                  <li key={l.href + l.label}>
                    {"external" in l && l.external ? (
                      <a
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex min-h-[44px] items-center text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-accent-cyan)]"
                      >
                        {l.label} ↗
                      </a>
                    ) : (
                      <Link
                        href={l.href}
                        className="flex min-h-[44px] items-center text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-accent-cyan)]"
                      >
                        {l.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-8 flex flex-col gap-3 border-t border-[var(--color-border)] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-relaxed text-[var(--color-text-secondary)]">
            Teaching visuals and calculators — always verify with approved plant procedures before field work.
          </p>
          <p className="flex-none text-xs text-[var(--color-text-secondary)]" style={{ fontFamily: "var(--font-mono)" }}>
            © {new Date().getFullYear()} Satish Kumar Jaiswal
          </p>
        </div>
      </div>
    </footer>
  );
}
