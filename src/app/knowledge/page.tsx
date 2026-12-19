import Link from "next/link";
import { blogPosts } from "@/data/blog";

type Item = { title: string; href: string; level: string; desc?: string };
type Cat = { id: string; anchor?: string; title: string; desc: string; items: Item[] };

const k = (slug: string, title: string, level: string): Item => ({
  title, level, href: `/knowledge/instrumentation/${slug}`,
});
const b = (slug: string): Item => {
  const p = blogPosts.find((x) => x.slug === slug)!;
  return { title: p.title, level: "Field article", href: `/blog/${p.slug}`, desc: p.description };
};

// 8 categories, real articles only — a category shows only because it has articles.
const CATS: Cat[] = [
  { id: "signals", title: "Signals & Loops", desc: "4–20 mA, scaling, HART and loop power — the language every instrument speaks.",
    items: [k("4-20ma-signal", "4–20 mA Signal Standard", "🟢 Beginner"), b("signal-scaling-guide"), b("loop-voltage-and-cables")] },
  { id: "pressure", anchor: "measurement", title: "Pressure", desc: "Gauges and transmitters: selection, calibration and honest accuracy.",
    items: [k("pressure-gauges", "Pressure Gauges", "🟢 Beginner"), k("pressure-transmitters", "Pressure Transmitters", "🟡 Technician"), k("pressure-transmitter-calibration", "Pressure Transmitter Calibration", "🟡 Technician"), b("5-point-transmitter-calibration")] },
  { id: "temperature", title: "Temperature", desc: "RTD, thermocouple and gauges — two different conversion problems.",
    items: [k("temperature-gauges", "Temperature Gauges", "🟡 Technician"), k("rtd-pt100", "RTD Pt100 Explained", "🟡 Technician"), k("thermocouple-types", "Thermocouple Types", "🟡 Technician"), b("rtd-and-thermocouple")] },
  { id: "flow-level", title: "Flow & Level", desc: "DP flow, square-root extraction and wet/dry leg level, with worked numbers.",
    items: [k("dp-flow-calculation", "DP Flow Calculation", "🟡 Technician"), b("dp-flow-square-root"), b("dp-level-wet-dry-leg")] },
  { id: "valves", title: "Valves & Final Elements", desc: "Where the signal becomes movement: Cv/Kv and valve truth.",
    items: [b("valve-cv-basics")] },
  { id: "control-pid", anchor: "control", title: "Control & PID", desc: "Loops and PID behaviour you can see, one parameter at a time.",
    items: [b("pid-response-basics")] },
  { id: "safety", title: "Safety & Logic", desc: "SIS voting and cause-and-effect that must prove itself.",
    items: [k("2oo3-logic", "2oo3 Voting Logic", "🔴 Expert"), b("voting-and-cause-effect")] },
  { id: "commissioning", anchor: "commissioning", title: "Commissioning & Maintenance", desc: "Satish's speciality: loop checks, FAT/SAT, calibration error and traceable records.",
    items: [k("loop-checklist", "Loop Check Checklist", "🟡 Technician"), b("commissioning-records"), b("calibration-error-and-tolerance")] },
];

export default function KnowledgePage() {
  const total = CATS.reduce((n, c) => n + c.items.length, 0);
  return (
    <div className="page-enter mx-auto max-w-6xl px-4 py-12">
      <p className="text-[11px] font-semibold uppercase tracking-[.16em] text-[var(--color-accent-cyan)]" style={{ fontFamily: "var(--font-mono)" }}>
        Smart Instrument Hub · Learn / Study
      </p>
      <h1 className="mt-3 text-4xl font-[650] tracking-[-0.02em] text-[var(--color-text-primary)] sm:text-5xl" style={{ fontFamily: "var(--font-display)" }}>
        Learn, organised by job
      </h1>
      <p className="mt-4 max-w-2xl text-base font-normal leading-[1.65] text-[var(--color-text-secondary)] sm:text-[17px]">
        {total} real articles in 8 categories — measurement, control systems, and commissioning &amp; maintenance.
        Beginner to expert, no empty sections, no invented counts.
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {CATS.map((c) => (
          <a key={c.id} href={`#${c.id}`} className="flex min-h-[44px] items-center rounded-full border border-[var(--color-border-light)] px-4 text-sm font-medium text-[var(--color-text-primary)] active:scale-95">
            {c.title} ({c.items.length})
          </a>
        ))}
      </div>

      {CATS.map((c) => (
        <section key={c.id} id={c.id} aria-labelledby={`h-${c.id}`} className="mt-12 scroll-mt-24">
          {c.anchor && <span id={c.anchor} className="block scroll-mt-24" aria-hidden="true" />}
          <h2 id={`h-${c.id}`} className="text-2xl font-[650] tracking-[-0.02em] text-[var(--color-text-primary)]" style={{ fontFamily: "var(--font-display)" }}>
            {c.title}
          </h2>
          <p className="mt-1 max-w-2xl font-normal leading-[1.65] text-[var(--color-text-secondary)]">{c.desc}</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {c.items.map((a) => (
              <Link key={a.href} href={a.href} className="flex min-h-[72px] items-center gap-3 rounded-[20px] border border-[var(--color-border)] bg-[var(--color-bg-card)] p-5 active:scale-[.98]">
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold text-[var(--color-accent-cyan)]">{a.level}</span>
                  <span className="mt-0.5 block font-semibold leading-snug text-[var(--color-text-primary)]">{a.title}</span>
                  {a.desc && <span className="mt-1 block text-sm font-normal leading-[1.6] text-[var(--color-text-secondary)]">{a.desc}</span>}
                </span>
                <span aria-hidden="true" className="text-2xl text-[var(--color-accent-cyan)]">›</span>
              </Link>
            ))}
          </div>
        </section>
      ))}

      <p className="mt-12 rounded-[20px] border border-[var(--color-border)] bg-[var(--color-bg-card)] p-5 font-normal leading-[1.65] text-[var(--color-text-secondary)]">
        Want a topic explained next — loop folders, functional testing, startup faults?{" "}
        <a className="font-semibold text-[var(--color-accent-cyan)]" href="https://www.linkedin.com/in/jaissatish/" target="_blank" rel="noopener noreferrer">
          Ask Satish on LinkedIn ↗
        </a>
      </p>
    </div>
  );
}
