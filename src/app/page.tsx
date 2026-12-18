import Link from "next/link";
import { blogPosts } from "@/data/blog";
import { ClosedLoopVisual, Reveal } from "@/components/visuals/LiveVisuals";

const quickTools = [
  { icon: "〰️", title: "4–20 mA Signal", desc: "Percent ↔ milliamp, live", href: "/tools#ma" },
  { icon: "🎯", title: "Calibration Points", desc: "5-point test values in seconds", href: "/tools#pcal" },
  { icon: "🌊", title: "DP Flow", desc: "Why 25% DP means 50% flow", href: "/tools#dp" },
  { icon: "🌡️", title: "RTD Pt100", desc: "Resistance ↔ temperature", href: "/tools#rtd" },
];

const paths = [
  {
    level: "🟢 Beginner",
    title: "Start with the loop",
    desc: "What a 4–20 mA signal is and how it reaches the DCS.",
    href: "/knowledge/instrumentation/4-20ma-signal",
  },
  {
    level: "🟡 Technician",
    title: "Calibrate with confidence",
    desc: "5-point calibration, error and tolerance, field steps.",
    href: "/blog/5-point-transmitter-calibration",
  },
  {
    level: "🔴 Expert",
    title: "Safety logic that proves itself",
    desc: "2oo3 voting and cause-and-effect testing, honestly.",
    href: "/blog/voting-and-cause-effect",
  },
];

const stats = [
  { value: "26", label: "Free tools" },
  { value: "21", label: "Articles" },
  { value: "1", label: "Live hub" },
  { value: "15+", label: "Years field" },
];

export default function HomePage() {
  const latest = blogPosts.slice(0, 3);
  return (
    <div className="page-enter mx-auto max-w-6xl px-4 pb-16">
      {/* Hero — answer first */}
      <section className="relative overflow-hidden py-10 sm:py-14">
        <div className="orb orb-blue" style={{ top: "-10%", left: "-12%" }} />
        <div className="orb orb-orange" style={{ top: "30%", right: "-8%" }} />
        <div className="relative">
          <p className="text-[11px] font-semibold uppercase tracking-[.16em] text-[var(--color-accent-cyan)]" style={{ fontFamily: "var(--font-mono)" }}>
            Tools · Learn · Portfolio
          </p>
          <h1
            className="mt-3 max-w-3xl text-[clamp(34px,9vw,56px)] font-bold leading-[1.06] tracking-[-0.025em] text-[var(--color-text-primary)]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Field knowledge, <span className="gradient-text">beautifully simple.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base font-normal leading-[1.65] text-[var(--color-text-secondary)] sm:text-[17px]">
            Instrumentation Smart Hub gives instrument engineers and technicians 26 free field tools,
            21 clear articles and live simulators — built by Satish Kumar Jaiswal from 15+ years of
            commissioning, startup and maintenance on mega-projects.
          </p>
          <Link
            href="/search"
            className="mt-6 flex min-h-[56px] max-w-xl items-center rounded-2xl border border-[var(--color-border-light)] bg-[var(--color-bg-card)] px-5 text-base text-[var(--color-text-muted)]"
            aria-label="Search tools and articles"
          >
            ⌕&nbsp; Search tool, topic, fault…
          </Link>
          <div className="mt-4 flex flex-wrap gap-2">
            {[
              { label: "⚡ Field tools", href: "/tools" },
              { label: "📚 Beginner path", href: "/knowledge/instrumentation/4-20ma-signal" },
              { label: "🛡️ Safety", href: "/blog/voting-and-cause-effect" },
              { label: "👤 About Satish", href: "/about" },
            ].map((c) => (
              <Link
                key={c.href + c.label}
                href={c.href}
                className="flex min-h-[44px] items-center rounded-full border border-[var(--color-border-light)] px-4 text-sm font-medium text-[var(--color-text-primary)] active:scale-95"
              >
                {c.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Live loop — animation visible immediately */}
      <section aria-label="Live closed loop visual" className="pb-10">
        <Reveal><ClosedLoopVisual /></Reveal>
      </section>

      {/* Quick tools */}
      <section aria-labelledby="quick-tools">
        <div className="flex items-end justify-between gap-4">
          <h2 id="quick-tools" className="text-2xl font-[650] tracking-[-0.02em] text-[var(--color-text-primary)]" style={{ fontFamily: "var(--font-display)" }}>
            ⚡ Quick field tools
          </h2>
          <Link href="/tools" className="flex min-h-[44px] flex-none items-center text-sm font-semibold text-[var(--color-accent-cyan)]">
            All 26 tools →
          </Link>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {quickTools.map((t) => (
            <Link
              key={t.href}
              href={t.href}
              className="glass-card flex min-h-[132px] flex-col rounded-[20px] p-5 active:scale-[.97]"
              style={{ border: "1px solid var(--color-border)", background: "var(--color-bg-card)" }}
            >
              <span aria-hidden="true" className="text-3xl">{t.icon}</span>
              <span className="mt-3 block font-semibold leading-snug text-[var(--color-text-primary)]">{t.title}</span>
              <span className="mt-1 block text-sm font-normal leading-[1.6] text-[var(--color-text-secondary)]">{t.desc}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Learn paths */}
      <section aria-labelledby="learn-paths" className="mt-10">
        <h2 id="learn-paths" className="text-2xl font-[650] tracking-[-0.02em] text-[var(--color-text-primary)]" style={{ fontFamily: "var(--font-display)" }}>
          📚 Learn, step by step
        </h2>
        <div className="mt-4 space-y-3">
          {paths.map((p) => (
            <Link
              key={p.href}
              href={p.href}
              className="flex min-h-[72px] items-center gap-4 rounded-[20px] border border-[var(--color-border)] bg-[var(--color-bg-card)] p-5 active:scale-[.98]"
            >
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold text-[var(--color-accent-cyan)]">{p.level}</span>
                <span className="mt-1 block font-semibold leading-snug text-[var(--color-text-primary)]">{p.title}</span>
                <span className="mt-1 block text-sm font-normal leading-[1.6] text-[var(--color-text-secondary)]">{p.desc}</span>
              </span>
              <span aria-hidden="true" className="text-2xl text-[var(--color-accent-cyan)]">›</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Latest articles */}
      <section aria-labelledby="latest" className="mt-10">
        <div className="flex items-end justify-between gap-4">
          <h2 id="latest" className="text-2xl font-[650] tracking-[-0.02em] text-[var(--color-text-primary)]" style={{ fontFamily: "var(--font-display)" }}>
            Latest articles
          </h2>
          <Link href="/blog" className="flex min-h-[44px] flex-none items-center text-sm font-semibold text-[var(--color-accent-cyan)]">
            All blog →
          </Link>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {latest.map((p) => (
            <Link
              key={p.slug}
              href={`/blog/${p.slug}`}
              className="rounded-[20px] border border-[var(--color-border)] bg-[var(--color-bg-card)] p-5 active:scale-[.98]"
            >
              <span className="text-[11px] font-semibold uppercase tracking-[.12em] text-[var(--color-accent-cyan)]" style={{ fontFamily: "var(--font-mono)" }}>
                {p.category} · {p.date}
              </span>
              <span className="mt-2 block font-semibold leading-snug text-[var(--color-text-primary)]">{p.title}</span>
              <span className="mt-2 block text-sm font-normal leading-[1.65] text-[var(--color-text-secondary)]">{p.description}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* About Satish teaser */}
      <section
        aria-labelledby="about-satish"
        className="mt-10 rounded-[20px] border border-[var(--color-border)] p-5 sm:p-6"
        style={{ background: "linear-gradient(160deg,#172842,#101b30)" }}
      >
        <p className="text-[11px] font-semibold uppercase tracking-[.16em] text-[var(--color-accent-cyan)]" style={{ fontFamily: "var(--font-mono)" }}>
          About the engineer
        </p>
        <h2 id="about-satish" className="mt-2 text-3xl font-bold tracking-[-0.02em] text-[var(--color-text-primary)]" style={{ fontFamily: "var(--font-display)" }}>
          Satish Kumar Jaiswal
        </h2>
        <p className="mt-2 font-medium leading-[1.6] text-[var(--color-accent-cyan)]">
          ICSS Engineer · Pre-Commissioning · Commissioning &amp; Startup · Maintenance
        </p>
        <p className="mt-3 max-w-2xl font-normal leading-[1.65] text-[var(--color-text-secondary)]">
          Senior/Lead I&amp;C commissioning and maintenance engineer — NEOM Green Hydrogen, NSRP Refinery
          and ADNOC facilities. Core I&amp;C first; AI dashboards and field apps second.
        </p>
        <div className="mt-5 grid grid-cols-3 gap-3">
          {[
            { value: "67k+", label: "Loops" },
            { value: "99.2%", label: "NEOM first-pass" },
            { value: "85+", label: "Team coordinated" },
          ].map((s) => (
            <div key={s.label} className="flex h-full flex-col items-center justify-center rounded-[20px] border border-[var(--color-border)] bg-[var(--color-bg-primary)] p-5 text-center">
              <span className="block text-2xl font-bold tabular-nums text-[var(--color-accent-cyan)]" style={{ fontFamily: "var(--font-display)" }}>{s.value}</span>
              <span className="mt-1 block text-[11px] font-medium uppercase tracking-[.08em] text-[var(--color-text-secondary)]">{s.label}</span>
            </div>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/about" className="flex min-h-[48px] items-center rounded-2xl bg-[var(--color-accent-blue)] px-6 font-semibold text-black active:scale-95">
            See portfolio →
          </Link>
          <a
            href="https://www.linkedin.com/in/jaissatish/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[48px] items-center rounded-2xl border border-[var(--color-border-light)] px-6 font-semibold text-[var(--color-text-primary)] active:scale-95"
          >
            in LinkedIn ↗
          </a>
        </div>
      </section>

      {/* Honest stats + roadmap */}
      <section aria-label="Site facts" className="mt-10 grid grid-cols-4 gap-3">
        {stats.map((s) => (
          <div key={s.label} className="flex h-full flex-col items-center justify-center rounded-[20px] border border-[var(--color-border)] bg-[var(--color-bg-card)] p-5 text-center">
            <span className="block text-2xl font-[650] tracking-[-0.02em] text-[var(--color-text-primary)]" style={{ fontFamily: "var(--font-display)" }}>{s.value}</span>
            <span className="mt-1 block text-[11px] font-medium uppercase tracking-[.08em] text-[var(--color-text-secondary)]">{s.label}</span>
          </div>
        ))}
      </section>
      <p className="mt-6 rounded-[20px] border border-dashed border-[var(--color-border-light)] p-5 text-sm font-normal leading-[1.65] text-[var(--color-text-secondary)]">
        <strong className="text-[var(--color-text-primary)]">Roadmap:</strong> PLC, SCADA and DCS hubs are in
        preparation. They will appear here only when real articles are published — no empty promises.
      </p>
    </div>
  );
}
