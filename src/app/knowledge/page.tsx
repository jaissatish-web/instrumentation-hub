import Link from "next/link";

const articles = [
  { slug: "4-20ma-signal", title: "4–20 mA Signal Standard", level: "🟢 Beginner" },
  { slug: "pressure-gauges", title: "Pressure Gauges", level: "🟢 Beginner" },
  { slug: "pressure-transmitters", title: "Pressure Transmitters", level: "🟡 Technician" },
  { slug: "temperature-gauges", title: "Temperature Gauges", level: "🟡 Technician" },
  { slug: "rtd-pt100", title: "RTD Pt100 Explained", level: "🟡 Technician" },
  { slug: "thermocouple-types", title: "Thermocouple Types", level: "🟡 Technician" },
  { slug: "dp-flow-calculation", title: "DP Flow Calculation", level: "🟡 Technician" },
  { slug: "pressure-transmitter-calibration", title: "Pressure Transmitter Calibration", level: "🟡 Technician" },
  { slug: "loop-checklist", title: "Loop Check Checklist", level: "🟡 Technician" },
  { slug: "2oo3-logic", title: "2oo3 Voting Logic", level: "🔴 Expert" },
];

export default function KnowledgePage() {
  return (
    <div className="page-enter mx-auto max-w-6xl px-4 py-12">
      <p className="text-[11px] font-black uppercase tracking-[.16em] text-[var(--color-accent-cyan)]" style={{ fontFamily: "var(--font-mono)" }}>
        Learn · 1 live hub · 10 articles
      </p>
      <h1 className="mt-3 text-4xl font-black text-[var(--color-text-primary)] sm:text-5xl" style={{ fontFamily: "var(--font-display)" }}>
        Learn <span className="gradient-blue">Instrumentation</span>
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--color-text-secondary)] sm:text-lg">
        One live hub today: Instrumentation — pressure, temperature, flow, level, valves, calibration and
        commissioning, explained from beginner to expert. More hubs join only when real articles are ready.
      </p>

      <Link
        href="/knowledge/instrumentation"
        className="mt-8 block rounded-[26px] border border-[var(--color-border-light)] p-6 active:scale-[.99] sm:p-8"
        style={{ background: "linear-gradient(160deg,#172842,#101b30)" }}
      >
        <span aria-hidden="true" className="text-4xl">📡</span>
        <span className="mt-3 block text-2xl font-black text-[var(--color-text-primary)]" style={{ fontFamily: "var(--font-display)" }}>
          Instrumentation Hub
        </span>
        <span className="mt-1 block text-sm font-bold text-[var(--color-accent-cyan)]">10 articles · live now</span>
        <span className="mt-2 block max-w-2xl leading-relaxed text-[var(--color-text-secondary)]">
          Pressure, temperature, flow, level, analytical, control valves, calibration, installation and
          commissioning — with diagrams, worked examples and related tools.
        </span>
        <span className="mt-5 inline-flex min-h-[48px] items-center rounded-2xl bg-[var(--color-accent-blue)] px-6 font-black text-black">
          Open hub →
        </span>
      </Link>

      <h2 className="mt-12 text-2xl font-black text-[var(--color-text-primary)]" style={{ fontFamily: "var(--font-display)" }}>
        All 10 articles
      </h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {articles.map((a) => (
          <Link
            key={a.slug}
            href={`/knowledge/instrumentation/${a.slug}`}
            className="flex min-h-[64px] items-center gap-3 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-4 active:scale-[.98]"
          >
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-black text-[var(--color-accent-cyan)]">{a.level}</span>
              <span className="mt-0.5 block font-bold text-[var(--color-text-primary)]">{a.title}</span>
            </span>
            <span aria-hidden="true" className="text-2xl text-[var(--color-accent-cyan)]">›</span>
          </Link>
        ))}
      </div>

      <p className="mt-10 rounded-2xl border border-dashed border-[var(--color-border-light)] px-5 py-4 text-sm leading-relaxed text-[var(--color-text-secondary)]">
        <strong className="text-[var(--color-text-primary)]">Roadmap:</strong> PLC, SCADA, DCS, process control,
        electrical and functional-safety hubs are in preparation. No invented article counts — each hub appears
        here when its first real articles publish.
      </p>
    </div>
  );
}
