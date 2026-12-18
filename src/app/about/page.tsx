import type { Metadata } from "next";
import Link from "next/link";
import { ClosedLoopVisual, CompressorVisual, ControlValveVisual, Counter, PidVisual, Reveal, RotatingTitles } from "@/components/visuals/LiveVisuals";

export const metadata: Metadata = {
  title: "Satish Kumar Jaiswal — Senior / Lead I&C Commissioning & Maintenance Engineer | NEOM, ICSS",
  description: "Full portfolio: Senior / Lead I&C Commissioning & Maintenance Engineer, 15+ years GCC & Asia. NEOM Green Hydrogen 50,000+ loops at 99.2% first-pass, 85+ team. ICSS DCS/SIS/ESD/F&G, FAT/SAT, AI-enabled dashboards.",
};

const TITLES = ["ICSS Engineer", "Instrument Expert", "Pre-Commissioning Expert", "Commissioning & Startup Expert", "Maintenance & Reliability", "Functional Testing / FAT-SAT", "AI-Enabled I&C Engineer"];
const OPEN_TO = ["Saudi Arabia", "UAE", "Qatar", "Oman", "Kuwait"];
const EXPERTISE = [
  { icon: "🧪", name: "Pre-Commissioning", color: "#00e676", desc: "Dry/wet functional testing, field-to-DCS verification, continuity & IR testing, HART/Fieldbus communication checks, mechanical-completion and ITR readiness.", points: ["50,000+ NEOM loops, 99.2% first-pass", "ITR / punch / handover control"] },
  { icon: "🚀", name: "Commissioning & Startup", color: "#ffb020", desc: "System commissioning, equipment startup, operational readiness, production stabilisation and smooth transition to Operations.", points: ["Refinery first startup at NSRP", "Conveyor startup at Al Taweelah"] },
  { icon: "🛠️", name: "Maintenance & Reliability", color: "#c86bff", desc: "Preventive, predictive & corrective maintenance, breakdown troubleshooting, RCA, trip investigation, first-up alarm & SOE analysis, bad-actor rectification.", points: ["Assistant Superintendent, NSRP utilities", "30+ engineers & technicians led"] },
  { icon: "🛡️", name: "ICSS — DCS / SIS / ESD / F&G", color: "#00e5ff", desc: "ICSS integration, control narrative & philosophy review, Cause & Effect and interlock verification, fail-safe logic, third-party package interface validation.", points: ["Electrolyser & vendor packages at NEOM", "BMS sequence verification"] },
  { icon: "✅", name: "FAT / SAT & Functional Testing", color: "#ff3d7e", desc: "Factory and site acceptance testing with OEM vendors, logic and interlock testing, safety-critical device functional verification, witness and sign-off.", points: ["FAT/SAT across ADNOC & NSRP projects", "SILbus integration testing"] },
  { icon: "〰️", name: "Loop Testing & Calibration", color: "#ff6b35", desc: "Smart transmitters, control & solenoid valves, positioners, PSVs, analysers and vibration systems — calibrated, loop-checked and proven end to end.", points: ["67,000+ cumulative loop checks", "HART / Fieldbus smart instruments"] },
  { icon: "⚙️", name: "Packages — STG / GTG / Compressors", color: "#00b4ff", desc: "Turbine, boiler and rotating-equipment instrumentation: protection, trip logic, vibration monitoring and package control integration.", points: ["5×35 MW STG · 2×65 MW GTG, GE Mark VI", "4 boilers + BFW pumps, utilities"] },
  { icon: "🤖", name: "AI Dashboards & Automation", color: "#7c5cff", desc: "Agentic AI / LLM workflows, Excel & HTML dashboards for loop progress, ITR/punch tracking and reporting — plus field apps technicians actually use.", points: ["SATISH-TALK live app", "Instrumentation Smart Hub"] },
];
const JOURNEY = [
  { when: "May 2024 — Present", role: "Instrument Pre-Commissioning Engineer", where: "CCC — Air Products · NEOM Green Hydrogen Complex, Duba, Tabuk, Saudi Arabia", tag: "World's largest green hydrogen facility", color: "#00e676", bullets: ["Managed 50,000+ instrumentation loop checks at 99.2% first-pass accuracy, ahead of startup schedule", "Coordinated pre-commissioning, calibration, functional testing and ICSS/DCS/SIS integration across major process facilities", "SIS/ESD, F&G, electrolyser licensor and third-party vendor package integration — logic, interlock and interface validation", "Supervised 85+ supervisors & technicians; ITR, punch-list, mechanical completion and progressive handover", "AI workflow automation for ITR/punch tracking and commissioning progress reporting"] },
  { when: "Dec 2018 — Feb 2024", role: "I&C Engineer → Senior Engineer → Assistant Superintendent (Utility Maintenance)", where: "PEC Ltd · NSRP Refinery (200,000 BPD), Nghi Son, Vietnam", tag: "Asia's largest single-train refinery", color: "#00e5ff", bullets: ["Progressed through three levels over 5+ years — commissioning, startup, then utility maintenance leadership", "Utilities scope: 5×35 MW STGs, 2×65 MW GTGs with GE Mark VI, 4 boilers, BFW pumps and auxiliaries", "Trip investigation via alarm history, SOE and first-up alarm analysis; RCA and bad-actor rectification", "CDU, Polypropylene, Aromatics and Utilities — smart transmitters, valves, analysers, vibration systems", "Led 30+ instrumentation engineers & technicians; maintenance planning and reliability KPIs"] },
  { when: "Jun — Nov 2018", role: "I&C Pre-Commissioning Engineer", where: "Bechtel · Al Taweelah Alumina Refinery, Abu Dhabi, UAE", tag: "ADNOC standards", color: "#ffb020", bullets: ["Loop testing, calibration, signal verification and functional logic testing across DCS, SIS and automation systems", "Dry/wet commissioning, SILbus integration, interlock and Cause & Effect testing for safety-critical systems", "FAT/SAT coordination with international vendors; ITR/ICAPS documentation and system handover", "Conveyor system commissioning & startup — recognised by vendor and client for technical contribution"] },
  { when: "Jul 2016 — Jun 2018", role: "I&C Commissioning & Maintenance Engineer", where: "JGCS (JV) / SK E&C · NSRP Refinery, Vietnam", tag: "Plant commissioning & first startup", color: "#ff6b35", bullets: ["Pre-commissioning, commissioning and startup across CDU, PPU, Aromatics, Utilities, Ammonia & Hydrogen units", "Honeywell DCS, SIS/ESD, PLC and third-party package integration — signal, communication and logic validation", "BMS sequence verification, ESD logic validation and fail-safe testing for pumps, compressors and boilers", "Daily commissioning planning, manpower allocation and technical meetings with Operations, Maintenance and OEMs", "FAT/SAT, punch-list clearance, system readiness and final handover to Operations"] },
  { when: "Aug 2014 — Jun 2016", role: "Instrument Commissioning Engineer", where: "Hyundai Engineering · TAKREER Base Oil Unit, ADNOC, Abu Dhabi, UAE", tag: "Direct ADNOC project delivery", color: "#c86bff", bullets: ["Pre-commissioning, loop checks, dry/wet and functional testing of DCS, ESD (FSC), BMS and SCADA to ADNOC standards", "Fail-safe logic verification, Cause & Effect matrix and control philosophy implementation for safety interlocks", "Testing & calibration of positioners, PSVs, solenoid valves, analysers and smart transmitters; FAT/SAT witnessing", "Vendor coordination and documentation review against ADNOC engineering standards"] },
  { when: "Aug 2011 — Jul 2014", role: "Instrumentation Engineer → Instrument & Control Engineer", where: "UB Engineering & Sulzer Ltd · India", tag: "Foundation years", color: "#00b4ff", bullets: ["Instrument installation, verification, calibration and loop checking on industrial and manufacturing projects", "DCS/SCADA checkout, functional testing and safety-system (ESD/F&G) field commissioning", "PLC programming support, system integration, technical documentation and sign-off records", "Built the commissioning methodology later scaled to 67,000+ loops on mega-projects"] },
];
const SYSTEMS = [
  { group: "Control & Safety Systems", color: "#00e5ff", items: ["Honeywell TPS / Experion", "Yokogawa CENTUM VP", "Foxboro Evo", "Triconex TS3000 SIS", "FSC ESD", "Allen-Bradley PLC", "Siemens PLC", "GE Mark VI Turbine Control", "F&G Systems", "BMS"] },
  { group: "Engineering & Completion Tools", color: "#ffb020", items: ["SPI / INtools", "ICAPS", "Emerson AMS", "GoCompletions", "EDIS", "MS Office Suite"] },
  { group: "Field Instruments", color: "#00e676", items: ["HART Smart Transmitters", "Fieldbus Instruments", "Control Valves & Positioners", "Solenoid Valves", "Pressure Relief Valves", "Process Analysers", "Vibration Monitoring (MMS)", "Flow · Pressure · Level · Temperature"] },
  { group: "Documents I Work From", color: "#c86bff", items: ["P&IDs", "Loop Diagrams", "Hook-Up Drawings", "Instrument Index & I/O Lists", "Data Sheets", "Cause & Effect Matrices", "Control Narratives & Philosophy"] },
];
const PROJECTS = [
  { name: "SATISH-TALK", desc: "Live field-communication app built for loop-test teams — clear talk between field technician and control room during loop checking.", href: "https://satishtalk.vercel.app/", cta: "Open live app →", color: "#00e676" },
  { name: "Instrumentation Smart Hub", desc: "This site — 26 free field tools, clear category-wise articles and live instrument simulators for engineers and technicians, mobile-first.", href: "/tools", cta: "Explore the tools →", color: "#00e5ff" },
  { name: "AI Commissioning Dashboards", desc: "Agentic AI / LLM workflows with Excel & HTML dashboards for loop progress, ITR/punch tracking, reporting and handover control. No confidential client data.", href: "https://www.linkedin.com/in/jaissatish/", cta: "See on LinkedIn →", color: "#c86bff" },
  { name: "Tools & Knowledge Library", desc: "Practical calculators and beginner-to-expert instrumentation articles — 4–20 mA, calibration, DP flow, PID, safety logic and more.", href: "/knowledge", cta: "Start learning →", color: "#ffb020" },
];
const FAQ = [
  { q: "What roles is Satish open to?", a: "Senior / Lead I&C Commissioning & Maintenance roles with PMC/EPC contractors and owners in Saudi Arabia, UAE, Qatar, Oman and Kuwait — refinery, oil & gas, power and green hydrogen." },
  { q: "What is his strongest proof?", a: "67,000+ cumulative loop checks across 8+ mega-projects in 4 countries; at NEOM Green Hydrogen, 50,000+ loops at 99.2% first-pass accuracy while coordinating 85+ supervisors and technicians." },
  { q: "Which systems has he worked on?", a: "Honeywell TPS/Experion, Yokogawa CENTUM VP, Foxboro Evo, Triconex, FSC, Allen-Bradley, Siemens and GE Mark VI — with SPI/INtools, ICAPS, Emerson AMS and GoCompletions for engineering and completion." },
  { q: "Core I&C or AI — which comes first?", a: "Core I&C first: ICSS, pre-commissioning, commissioning/startup, functional testing, loop testing and maintenance. AI dashboards, automation and field apps are the second strength, built on that field experience." },
  { q: "How do I contact him?", a: "Through LinkedIn — linkedin.com/in/jaissatish. Portfolio, project summary and recommendations are there; this page mirrors the same facts." },
];
const jsonLd = {
  "@context": "https://schema.org", "@type": "Person", name: "Satish Kumar Jaiswal",
  jobTitle: "Senior / Lead I&C Commissioning & Maintenance Engineer",
  description: "15+ years GCC & Asia: pre-commissioning, commissioning, startup, functional testing, loop testing, maintenance. NEOM Green Hydrogen: 50,000+ loops at 99.2% first-pass, 85+ team coordinated.",
  url: "https://jaissatish-web.github.io/instrumentation-hub/about/",
  sameAs: ["https://www.linkedin.com/in/jaissatish/", "https://satishtalk.vercel.app/"],
  alumniOf: { "@type": "CollegeOrUniversity", name: "Uttar Pradesh Technical University (UPTU)" },
  knowsAbout: ["ICSS", "DCS", "SIS/ESD", "F&G", "Pre-commissioning", "Commissioning & Startup", "FAT/SAT", "Loop testing", "Maintenance & Reliability", "HART", "Fieldbus", "GE Mark VI"],
  knowsLanguage: ["English", "Hindi"],
};
const faqLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };

function SectionTitle({ children, sub, eyebrow }: { children: React.ReactNode; sub?: string; eyebrow?: string }) {
  return (
    <Reveal>
      {eyebrow ? <p className="mb-2 text-[11px] font-semibold uppercase tracking-[.16em] text-[var(--color-accent-cyan)]" style={{ fontFamily: "var(--font-mono)" }}>{eyebrow}</p> : null}
      <h2 className="text-[clamp(25px,6.5vw,34px)] font-[650] leading-[1.15] tracking-[-0.02em] text-[var(--color-text-primary)]" style={{ fontFamily: "var(--font-display)" }}>{children}</h2>
      {sub ? <p className="mt-2 max-w-2xl text-base font-normal leading-[1.65] text-[var(--color-text-secondary)]">{sub}</p> : null}
      <div className="mt-4 h-px w-full bg-[var(--color-border)]" aria-hidden="true" />
    </Reveal>
  );
}

export default function AboutPage() {
  return (
    <div className="page-enter mx-auto w-full max-w-6xl px-4 pb-24 sm:px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      {/* 1 HERO */}
      <section className="relative -mx-4 overflow-hidden border-b border-[var(--color-border)] px-4 pb-10 pt-10 sm:-mx-6 sm:px-6 sm:pt-14" style={{ background: "radial-gradient(720px 340px at 18% -10%, rgba(59,130,246,.14), transparent 62%), #0e1626" }}>
        <div className="orb orb-cyan" style={{ top: "-20%", right: "-10%" }} />
        <div className="relative">
          <div className="flex items-center gap-4">
            <div className="flex h-20 w-20 flex-none items-center justify-center rounded-[20px] text-3xl font-bold sm:h-24 sm:w-24" style={{ background: "#16223a", border: "1px solid rgba(148,163,184,.28)", color: "#5b9bff", fontFamily: "var(--font-display)" }} aria-label="Satish Kumar Jaiswal monogram">SJ</div>
            <div className="min-w-0">
              <p className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border-light)] bg-[var(--color-bg-card)] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[.12em] text-[#34d399]"><span className="pulse-dot" /> Open to GCC senior roles</p>
              <p className="mt-2 text-sm font-medium text-[#c9d9ef]">📍 Saudi Arabia · NEOM · 15+ yrs GCC &amp; Asia</p>
            </div>
          </div>
          <h1 className="mt-6 text-[clamp(34px,9.5vw,60px)] font-bold leading-[1.05] tracking-[-0.025em] text-white" style={{ fontFamily: "var(--font-display)" }}>Satish Kumar <span className="gradient-text">Jaiswal</span></h1>
          <p className="mt-3 text-[clamp(19px,5.4vw,28px)] leading-snug"><RotatingTitles titles={TITLES} /></p>
          <p className="mt-4 max-w-3xl text-base font-normal leading-[1.65] text-[#e2edfb] sm:text-lg">Senior / Lead I&amp;C Commissioning &amp; Maintenance Engineer | AI-Enabled Startup, FAT/SAT &amp; Dashboards | NEOM | ICSS, DCS/SIS/ESD/F&amp;G | PMC/EPC Refinery, Oil &amp; Gas, Power | 15+ Yrs GCC &amp; Asia</p>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="text-sm font-semibold uppercase tracking-wide text-[var(--color-text-secondary)]">Open to:</span>
            {OPEN_TO.map((c) => <span key={c} className="inline-flex min-h-[44px] items-center rounded-full border border-[var(--color-border-light)] bg-[#16223a] px-4 text-sm font-medium text-white">{c}</span>)}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="https://www.linkedin.com/in/jaissatish/" target="_blank" rel="noreferrer" className="flex min-h-[52px] items-center rounded-2xl bg-[#3b82f6] px-6 text-base font-semibold text-white active:scale-95">Connect on LinkedIn</a>
            <Link href="/tools" className="flex min-h-[52px] items-center rounded-2xl border border-[var(--color-border-light)] px-6 text-base font-semibold text-white active:scale-95">See my field tools</Link>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[
              { v: <Counter to={67} suffix="k+" />, l: "Cumulative loop checks", c: "#5b9bff" },
              { v: <Counter to={99.2} suffix="%" decimals={1} />, l: "First-pass at NEOM", c: "#5b9bff" },
              { v: <Counter to={85} suffix="+" />, l: "Team coordinated", c: "#5b9bff" },
              { v: <Counter to={15} suffix="+" />, l: "Years GCC & Asia", c: "#5b9bff" },
            ].map((s) => (
              <div key={s.l} className="flex h-full flex-col items-center justify-center rounded-[20px] border border-white/15 bg-black/35 p-5 text-center">
                <div className="text-3xl font-bold tabular-nums sm:text-4xl" style={{ color: s.c, fontFamily: "var(--font-display)" }}>{s.v}</div>
                <div className="mt-1 text-sm font-medium leading-snug text-[#d7e6fa]">{s.l}</div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm font-medium leading-[1.65] text-[#c9d9ef]">50,000+ loops at NEOM · 8+ mega-projects · 4 countries · English fluent · Hindi native</p>
        </div>
      </section>

      {/* 2 ABOUT */}
      <section className="pt-10">
        <SectionTitle eyebrow="Profile" sub="The same story as my LinkedIn — website and profile match, fact for fact.">About <span className="gradient-text">me</span></SectionTitle>
        <Reveal>
          <div className="mt-5 space-y-4 rounded-[20px] border border-[var(--color-border)] bg-[var(--color-bg-card)] p-5 text-base font-normal leading-[1.65] text-[var(--color-text-secondary)] sm:p-6 sm:text-[17px]">
            <p><b className="text-[var(--color-text-primary)]">Senior / Lead Instrumentation &amp; Control engineer with 15+ years across GCC and Asia</b> — pre-commissioning, commissioning, startup, functional testing, loop testing, maintenance and reliability for refinery, oil &amp; gas, petrochemical, alumina, power and green hydrogen plants.</p>
            <p>Currently supporting the <b className="text-[var(--color-text-primary)]">NEOM Green Hydrogen Complex, Saudi Arabia</b> — the world&apos;s largest green hydrogen facility — where I have managed <b className="text-[var(--color-text-primary)]">50,000+ loop checks at 99.2% first-pass accuracy</b> and coordinated <b className="text-[var(--color-text-primary)]">85+ supervisors and technicians</b> across ICSS, DCS, SIS/ESD, F&amp;G, electrolyser and third-party vendor packages.</p>
            <p>Before NEOM, five-plus years at <b className="text-[var(--color-text-primary)]">NSRP Vietnam (200,000 BPD)</b>, Asia&apos;s largest single-train refinery — progressing from I&amp;C Engineer to Assistant Superintendent across utilities, steam and gas turbines, boilers and process units — and direct <b className="text-[var(--color-text-primary)]">ADNOC project delivery in Abu Dhabi</b> with Hyundai (TAKREER Base Oil) and Bechtel (Al Taweelah Alumina).</p>
            <p>My strength is the full life of a loop and a system: <b className="text-[var(--color-text-primary)]">prove it in pre-commissioning, start it up safely, then keep it reliable</b> — RCA, trip investigation, first-up alarm and SOE analysis, bad-actor rectification. Core I&amp;C first; <b className="text-[var(--color-text-primary)]">AI dashboards, automation and field apps second</b>, built from real commissioning pain, not theory.</p>
          </div>
        </Reveal>
      </section>

      {/* 3 EXPERTISE */}
      <section className="pt-10">
        <SectionTitle eyebrow="Expertise" sub="Balanced identity — not loop-test only. Eight strengths, each proven on mega-projects.">What I can <span className="gradient-text">do</span></SectionTitle>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {EXPERTISE.map((e, i) => (
            <Reveal key={e.name} delay={(i % 2) * 70} className="h-full">
              <article className="flex h-full flex-col rounded-[20px] border bg-[var(--color-bg-card)] p-5" >
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 flex-none items-center justify-center rounded-2xl text-2xl" style={{ background: "#16223a", border: "1px solid rgba(148,163,184,.16)" }} aria-hidden="true">{e.icon}</span>
                  <h3 className="text-lg font-semibold leading-snug tracking-[-0.01em] text-[var(--color-text-primary)]">{e.name}</h3>
                </div>
                <p className="mt-3 text-base font-normal leading-[1.65] text-[var(--color-text-secondary)]">{e.desc}</p>
                <ul className="mt-3 space-y-1.5">
                  {e.points.map((p) => <li key={p} className="flex gap-2 text-sm font-medium leading-[1.6] text-[var(--color-text-primary)]"><span className="text-[var(--color-accent-cyan)]">▸</span>{p}</li>)}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 4 LIVE VISUALS */}
      <section className="pt-10">
        <SectionTitle eyebrow="Live visuals" sub="Real loops I commission — touch every visual. It moves because the plant moves.">My world, <span className="gradient-text">alive</span></SectionTitle>
        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          <Reveal><ClosedLoopVisual /></Reveal>
          <Reveal delay={80}><ControlValveVisual /></Reveal>
          <Reveal><CompressorVisual /></Reveal>
          <Reveal delay={80}><PidVisual /></Reveal>
        </div>
      </section>

      {/* 5 JOURNEY */}
      <section className="pt-10">
        <SectionTitle eyebrow="Experience" sub="15 years, 8+ mega-projects, 4 countries — role by role, with the proof.">Career <span className="gradient-text">journey</span></SectionTitle>
        <div className="relative mt-6 space-y-4 border-l-2 border-[var(--color-border)] pl-5 sm:pl-7">
          {JOURNEY.map((j, i) => (
            <Reveal key={j.when + j.role} delay={i * 40}>
              <article className="relative rounded-[20px] border bg-[var(--color-bg-card)] p-5" >
                <span className="absolute -left-[27px] top-6 h-3.5 w-3.5 rounded-full sm:-left-[35px]" style={{ background: "#3b82f6" }} />
                <p className="text-sm font-semibold uppercase tracking-wide text-[var(--color-accent-cyan)]">{j.when}</p>
                <h3 className="mt-1 text-lg font-semibold leading-snug tracking-[-0.01em] text-[var(--color-text-primary)]">{j.role}</h3>
                <p className="mt-1 text-base font-medium leading-[1.6] text-[var(--color-text-secondary)]">{j.where}</p>
                <p className="mt-2 inline-block rounded-full border border-[var(--color-border-light)] bg-[#16223a] px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--color-text-secondary)]">{j.tag}</p>
                <ul className="mt-3 space-y-2">
                  {j.bullets.map((b) => <li key={b} className="flex gap-2 text-base font-normal leading-[1.65] text-[var(--color-text-secondary)]"><span className="flex-none font-semibold text-[var(--color-accent-cyan)]">▸</span>{b}</li>)}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 6 SYSTEMS */}
      <section className="pt-10">
        <SectionTitle eyebrow="Platforms" sub="Platforms, tools and field instruments — hands-on, not just names on a CV.">Systems &amp; <span className="gradient-text">platforms</span></SectionTitle>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {SYSTEMS.map((g, i) => (
            <Reveal key={g.group} delay={(i % 2) * 70} className="h-full">
              <div className="flex h-full flex-col rounded-[20px] border border-[var(--color-border)] bg-[var(--color-bg-card)] p-5">
                <h3 className="text-base font-semibold uppercase tracking-wide text-[var(--color-text-primary)]">{g.group}</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {g.items.map((s) => <span key={s} className="inline-flex min-h-[44px] items-center rounded-full border px-4 text-sm font-medium text-[var(--color-text-primary)]" style={{ borderColor: "rgba(148,163,184,.16)", background: "#16223a" }}>{s}</span>)}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 7 PROJECTS */}
      <section className="pt-10">
        <SectionTitle eyebrow="Projects" sub="Built from field problems I lived — for technicians, engineers and commissioning teams.">Built by <span className="gradient-text">me</span></SectionTitle>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.name} delay={(i % 2) * 70} className="h-full">
              <a href={p.href} target={p.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="block flex h-full flex-col rounded-[20px] border bg-[var(--color-bg-card)] p-5 active:scale-[.98]" >
                <h3 className="text-xl font-semibold tracking-[-0.01em] text-[var(--color-text-primary)]">{p.name}</h3>
                <p className="mt-2 max-w-2xl text-base font-normal leading-[1.65] text-[var(--color-text-secondary)]">{p.desc}</p>
                <p className="mt-auto flex min-h-[44px] items-center pt-4 text-base font-semibold text-[var(--color-text-primary)]">{p.cta}</p>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 8 EDUCATION */}
      <section className="pt-10">
        <SectionTitle eyebrow="Education">Education</SectionTitle>
        <Reveal>
          <div className="mt-5 flex items-center gap-4 rounded-[20px] border border-[var(--color-border)] bg-[var(--color-bg-card)] p-5">
            <span className="flex h-16 w-16 flex-none items-center justify-center rounded-[20px] bg-[#16223a] border border-[var(--color-border)] text-4xl" aria-hidden="true">🎓</span>
            <div>
              <h3 className="text-lg font-semibold leading-snug tracking-[-0.01em] text-[var(--color-text-primary)]">B.Tech — Electronics &amp; Communication Engineering</h3>
              <p className="mt-1 text-base text-[var(--color-text-secondary)]">Uttar Pradesh Technical University (UPTU), India · 2012</p>
              <p className="mt-1 text-sm font-medium text-[var(--color-text-secondary)]">Languages: English (fluent) · Hindi (native)</p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 9 FAQ + CTA */}
      <section className="pt-10">
        <SectionTitle eyebrow="FAQ">Recruiter <span className="gradient-text">questions</span></SectionTitle>
        <div className="mt-5 space-y-3">
          {FAQ.map((f) => (
            <Reveal key={f.q}>
              <details className="rounded-[20px] border border-[var(--color-border)] bg-[var(--color-bg-card)] p-5">
                <summary className="flex min-h-[44px] cursor-pointer items-center text-base font-semibold text-[var(--color-text-primary)]">{f.q}</summary>
                <p className="mt-2 max-w-2xl text-base font-normal leading-[1.65] text-[var(--color-text-secondary)]">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <div className="mt-6 rounded-[20px] border border-[var(--color-border)] bg-[var(--color-bg-card)] p-5 sm:p-6">
            <h2 className="text-2xl font-bold tracking-[-0.02em] text-white sm:text-3xl" style={{ fontFamily: "var(--font-display)" }}>Need a loop, a system, a startup — done right first time?</h2>
            <p className="mt-2 max-w-2xl text-base font-normal leading-[1.65] text-[#e2edfb]">67,000+ loops · 99.2% first-pass at NEOM · 85+ team led · open to Saudi Arabia, UAE, Qatar, Oman and Kuwait. Let us talk on LinkedIn.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href="https://www.linkedin.com/in/jaissatish/" target="_blank" rel="noreferrer" className="inline-flex min-h-[52px] items-center rounded-2xl bg-[#3b82f6] px-6 text-base font-semibold text-white active:scale-95">Message Satish on LinkedIn →</a>
              <Link href="/tools" className="inline-flex min-h-[52px] items-center rounded-2xl border border-[var(--color-border-light)] px-6 text-base font-semibold text-white active:scale-95">Try my field tools</Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
