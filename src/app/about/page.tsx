import type { Metadata } from "next";
import Link from "next/link";
import { ClosedLoopVisual, CompressorVisual, ControlValveVisual, Counter, PidVisual, Reveal, RotatingTitles } from "@/components/visuals/LiveVisuals";

export const metadata: Metadata = {
  title: "Satish Kumar Jaiswal — Senior / Lead I&C Commissioning & Maintenance Engineer",
  description: "Senior / Lead I&C Commissioning & Maintenance Engineer, 15+ years GCC & Asia. NEOM Green Hydrogen: 50,000+ loop checks at 99.2% first-pass, 85+ team coordinated. ICSS, DCS/SIS/ESD/F&G, FAT/SAT, AI-enabled dashboards.",
};

const TITLES = ["ICSS Engineer", "Instrument Expert", "Pre-Commissioning Expert", "Commissioning & Startup Expert", "Maintenance & Reliability", "Functional Testing / FAT-SAT", "AI-Enabled I&C Engineer"];
const SKILLS = [
  { name: "ICSS integration — DCS/SIS/ESD/F&G, packages", pct: 96, color: "#00e5ff" },
  { name: "Pre-commissioning — functional & interlock testing", pct: 95, color: "#00e676" },
  { name: "Commissioning & startup — FAT/SAT, handover", pct: 94, color: "#ffb020" },
  { name: "Loop testing & calibration — HART/Fieldbus, valves", pct: 97, color: "#ff6b35" },
  { name: "Maintenance & reliability — RCA, bad-actor fixes", pct: 90, color: "#c86bff" },
  { name: "AI-enabled work — dashboards, field apps", pct: 84, color: "#00b4ff" },
];
const JOURNEY = [
  { when: "2024 — Now", where: "CCC / Air Products · NEOM Green Hydrogen, Saudi Arabia", what: "50,000+ loop checks at 99.2% first-pass. 85+ supervisors & technicians coordinated across ICSS, DCS, SIS/ESD, F&G and third-party packages." },
  { when: "2018 — 2024", where: "PEC Ltd · NSRP Refinery, Vietnam", what: "I&C Engineer → Assistant Superintendent. Utilities, 5×35 MW steam turbines, 2×65 MW gas turbines (GE Mark VI), 4 boilers." },
  { when: "2018", where: "Bechtel · Al Taweelah Alumina, Abu Dhabi", what: "Commissioning to ADNOC standards." },
  { when: "2016 — 2018", where: "JGCS / SK E&C · NSRP commissioning & startup", what: "Refinery commissioning and first startup." },
  { when: "2014 — 2016", where: "Hyundai · TAKREER Base Oil, ADNOC Abu Dhabi", what: "Pre-commissioning and loop testing." },
  { when: "2011 — 2014", where: "Sulzer / UB Engineering · India", what: "Foundation years — field instruments, calibration, maintenance." },
];
const SYSTEMS = ["Honeywell Experion", "Yokogawa CENTUM VP", "Foxboro Evo", "Triconex SIS", "HIMA FSC", "GE Mark VI", "Allen-Bradley", "Siemens", "SPI / INtools", "ICAPS", "Emerson AMS", "GoCompletions", "HART", "Fieldbus", "MMS / Bently Nevada"];
const PROJECTS = [
  { name: "SATISH-TALK", desc: "Live field-communication app for loop-test teams — talk clearly between field and control room.", href: "https://satishtalk.vercel.app/", cta: "Open live app →", color: "#00e676" },
  { name: "Instrumentation Smart Hub", desc: "This site — 26 free field tools, clear articles and live simulators for instrument engineers.", href: "/", cta: "Explore tools →", color: "#00e5ff" },
  { name: "AI Commissioning Dashboards", desc: "Agentic AI / LLM workflows, Excel & HTML dashboards for loop progress, punch and handover control. No confidential client data.", href: "https://www.linkedin.com/in/jaissatish/", cta: "See on LinkedIn →", color: "#c86bff" },
];
const FAQ = [
  { q: "What roles is Satish open to?", a: "Senior / Lead I&C Commissioning & Maintenance roles with PMC/EPC owners in Saudi Arabia, UAE, Qatar, Oman and Kuwait — refinery, oil & gas, power and green hydrogen." },
  { q: "What is his strongest proof?", a: "67,000+ cumulative loop checks; at NEOM Green Hydrogen, 50,000+ loops at 99.2% first-pass accuracy while coordinating 85+ supervisors and technicians." },
  { q: "Core I&C or AI — which comes first?", a: "Core I&C first: ICSS, pre-commissioning, commissioning/startup, functional testing, loop testing and maintenance. AI dashboards and field apps are the second strength, built on that field experience." },
];
const jsonLd = { "@context": "https://schema.org", "@type": "Person", name: "Satish Kumar Jaiswal", jobTitle: "Senior / Lead I&C Commissioning & Maintenance Engineer", url: "https://jaissatish-web.github.io/instrumentation-hub/about/", sameAs: ["https://www.linkedin.com/in/jaissatish/"], alumniOf: "B.Tech Electronics & Communication, UPTU (2012)", knowsAbout: ["ICSS", "DCS", "SIS/ESD", "F&G", "Pre-commissioning", "Commissioning & Startup", "FAT/SAT", "Loop testing", "Maintenance & Reliability"] };

export default function AboutPage() {
  return (
    <div className="page-enter mx-auto w-full max-w-6xl px-4 pb-24 sm:px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="hero-shine relative -mx-4 overflow-hidden px-4 pb-10 pt-10 sm:-mx-6 sm:px-6 sm:pt-14" style={{ background: "linear-gradient(135deg,#06283d 0%,#0a1f4d 38%,#2a1052 72%,#4d1608 100%)" }}>
        <div className="orb orb-cyan" style={{ top: "-20%", right: "-10%" }} />
        <div className="relative">
          <div className="flex items-center gap-4">
            <div className="flex h-20 w-20 flex-none items-center justify-center rounded-3xl text-3xl font-black text-black shadow-2xl sm:h-24 sm:w-24" style={{ background: "linear-gradient(135deg,#00e5ff,#00e676 55%,#ffb020)", fontFamily: "var(--font-display)" }} aria-label="Satish Kumar Jaiswal monogram">SJ</div>
            <div className="min-w-0">
              <p className="inline-flex items-center gap-2 rounded-full border border-[#00e676]/50 bg-black/30 px-3 py-1.5 text-[11px] font-black uppercase tracking-[.12em] text-[#00e676]"><span className="pulse-dot" /> Open to GCC senior roles</p>
              <p className="mt-2 text-sm font-bold text-[#b9cbe4]">NEOM · Saudi Arabia · 15+ yrs GCC &amp; Asia</p>
            </div>
          </div>
          <h1 className="mt-6 text-[clamp(34px,9.5vw,60px)] font-black leading-[1.02] text-white" style={{ fontFamily: "var(--font-display)" }}>Satish Kumar <span className="gradient-text">Jaiswal</span></h1>
          <p className="mt-3 text-[clamp(19px,5.4vw,28px)] leading-snug"><RotatingTitles titles={TITLES} /></p>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#d7e6fa] sm:text-lg">Senior / Lead Instrumentation &amp; Control engineer — pre-commissioning, commissioning, startup, functional testing, loop testing, maintenance and reliability for refinery, oil &amp; gas, power and green hydrogen plants. Currently at <b className="text-white">NEOM Green Hydrogen</b>: 50,000+ loop checks at 99.2% first-pass, 85+ team coordinated.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="https://www.linkedin.com/in/jaissatish/" target="_blank" rel="noreferrer" className="flex min-h-[52px] items-center rounded-2xl bg-[#00e5ff] px-6 text-base font-black text-black active:scale-95">Connect on LinkedIn</a>
            <Link href="/tools" className="flex min-h-[52px] items-center rounded-2xl border-2 border-white/40 px-6 text-base font-black text-white active:scale-95">See my field tools</Link>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[
              { v: <Counter to={67} suffix="k+" />, l: "Cumulative loop checks", c: "#00e5ff" },
              { v: <Counter to={99.2} suffix="%" decimals={1} />, l: "First-pass at NEOM", c: "#00e676" },
              { v: <Counter to={85} suffix="+" />, l: "Team coordinated", c: "#ffb020" },
              { v: <Counter to={15} suffix="+" />, l: "Years GCC & Asia", c: "#ff6b35" },
            ].map((s) => (
              <div key={s.l} className="rounded-3xl border border-white/15 bg-black/35 p-4">
                <div className="text-3xl font-black sm:text-4xl" style={{ color: s.c, fontFamily: "var(--font-display)" }}>{s.v}</div>
                <div className="mt-1 text-sm font-bold text-[#d7e6fa]">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pt-10">
        <Reveal>
          <h2 className="text-3xl font-black text-[var(--color-text-primary)]" style={{ fontFamily: "var(--font-display)" }}>My world, <span className="gradient-text">alive</span></h2>
          <p className="mt-2 text-base text-[var(--color-text-secondary)]">Real loops I commission — touch every visual. It moves because the plant moves.</p>
        </Reveal>
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <Reveal><ClosedLoopVisual /></Reveal>
          <Reveal delay={80}><ControlValveVisual /></Reveal>
          <Reveal><CompressorVisual /></Reveal>
          <Reveal delay={80}><PidVisual /></Reveal>
        </div>
      </section>

      <section className="pt-12">
        <Reveal>
          <h2 className="text-3xl font-black text-[var(--color-text-primary)]" style={{ fontFamily: "var(--font-display)" }}>What I can do</h2>
          <p className="mt-2 text-base text-[var(--color-text-secondary)]">Balanced identity — core I&amp;C first, AI second. Not loop-test only.</p>
        </Reveal>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {SKILLS.map((s, i) => (
            <Reveal key={s.name} delay={i * 60}>
              <div className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-5">
                <div className="flex items-start justify-between gap-3">
                  <p className="text-base font-bold leading-snug text-[var(--color-text-primary)]">{s.name}</p>
                  <span className="flex-none text-lg font-black" style={{ color: s.color }}>{s.pct}%</span>
                </div>
                <div className="mt-3 h-3 overflow-hidden rounded-full bg-black/40">
                  <div className="h-full rounded-full" style={{ width: `${s.pct}%`, background: `linear-gradient(90deg,${s.color},#00e5ff)` }} />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          {SYSTEMS.map((s) => <span key={s} className="rounded-full border border-[var(--color-border-light)] bg-[var(--color-bg-panel)] px-4 py-2.5 text-sm font-bold text-[var(--color-text-secondary)]">{s}</span>)}
        </div>
      </section>

      <section className="pt-12">
        <Reveal><h2 className="text-3xl font-black text-[var(--color-text-primary)]" style={{ fontFamily: "var(--font-display)" }}>Journey — 8+ mega-projects, 4 countries</h2></Reveal>
        <div className="relative mt-6 space-y-4 border-l-2 border-[var(--color-border)] pl-5 sm:pl-7">
          {JOURNEY.map((j, i) => (
            <Reveal key={j.when + j.where} delay={i * 50}>
              <article className="relative rounded-3xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-5">
                <span className="absolute -left-[27px] top-6 h-3.5 w-3.5 rounded-full bg-[#00e5ff] shadow-[0_0_12px_#00e5ff] sm:-left-[35px]" />
                <p className="text-sm font-black uppercase tracking-wide text-[var(--color-accent-cyan)]">{j.when}</p>
                <h3 className="mt-1 text-lg font-black leading-snug text-[var(--color-text-primary)]">{j.where}</h3>
                <p className="mt-1.5 text-base leading-relaxed text-[var(--color-text-secondary)]">{j.what}</p>
              </article>
            </Reveal>
          ))}
        </div>
        <p className="mt-4 text-base text-[var(--color-text-secondary)]">🎓 B.Tech Electronics &amp; Communication — UPTU, 2012.</p>
      </section>

      <section className="pt-12">
        <Reveal><h2 className="text-3xl font-black text-[var(--color-text-primary)]" style={{ fontFamily: "var(--font-display)" }}>Built by me</h2></Reveal>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.name} delay={i * 70}>
              <a href={p.href} target={p.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="block h-full rounded-3xl border bg-[var(--color-bg-card)] p-5 active:scale-[.98]" style={{ borderColor: p.color }}>
                <h3 className="text-xl font-black" style={{ color: p.color }}>{p.name}</h3>
                <p className="mt-2 text-base leading-relaxed text-[var(--color-text-secondary)]">{p.desc}</p>
                <p className="mt-4 flex min-h-[44px] items-center text-base font-black text-[var(--color-text-primary)]">{p.cta}</p>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="pt-12">
        <Reveal><h2 className="text-3xl font-black text-[var(--color-text-primary)]" style={{ fontFamily: "var(--font-display)" }}>Recruiter questions</h2></Reveal>
        <div className="mt-5 space-y-3">
          {FAQ.map((f) => (
            <Reveal key={f.q}>
              <details className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-5">
                <summary className="flex min-h-[44px] cursor-pointer items-center text-base font-black text-[var(--color-text-primary)]">{f.q}</summary>
                <p className="mt-2 text-base leading-relaxed text-[var(--color-text-secondary)]">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <div className="hero-shine mt-8 rounded-3xl p-6 sm:p-8" style={{ background: "linear-gradient(135deg,#06384d,#123a7a 55%,#3d1454)" }}>
            <h2 className="text-2xl font-black text-white sm:text-3xl" style={{ fontFamily: "var(--font-display)" }}>Need a loop, a system, a startup — done right first time?</h2>
            <p className="mt-2 max-w-2xl text-base leading-relaxed text-[#d7e6fa]">67,000+ loops, 99.2% first-pass at NEOM, 85+ team led. Let us talk on LinkedIn.</p>
            <a href="https://www.linkedin.com/in/jaissatish/" target="_blank" rel="noreferrer" className="mt-5 inline-flex min-h-[52px] items-center rounded-2xl bg-[#00e676] px-7 text-base font-black text-black active:scale-95">Message Satish on LinkedIn →</a>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
