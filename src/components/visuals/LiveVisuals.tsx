"use client";

import React, { useEffect, useRef, useState } from "react";

/* ---------- Reveal on scroll (transform/opacity only) ---------- */
export function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (e) => e.forEach((x) => { if (x.isIntersecting) { setOn(true); io.disconnect(); } }),
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={className} style={{
      opacity: on ? 1 : 0,
      transform: on ? "translateY(0)" : "translateY(26px)",
      transition: `opacity .65s ease ${delay}ms, transform .65s ease ${delay}ms`,
    }}>{children}</div>
  );
}

/* ---------- Animated counter ---------- */
export function Counter({ to, suffix = "", decimals = 0 }: { to: number; suffix?: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [val, setVal] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const io = new IntersectionObserver((e) => {
      if (!e[0].isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / 1400);
        setVal(to * (1 - Math.pow(1 - p, 3)));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.3 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to]);
  return <span ref={ref}>{val.toFixed(decimals)}{suffix}</span>;
}

/* ---------- Rotating role titles ---------- */
export function RotatingTitles({ titles }: { titles: string[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % titles.length), 2200);
    return () => clearInterval(id);
  }, [titles.length]);
  return (
    <span className="relative inline-block min-h-[1.5em] align-top" aria-live="polite">
      {titles.map((t, k) => (
        <span key={t} className="block font-semibold tracking-[-0.01em] text-[var(--color-accent-cyan)]" style={{
          position: k === i ? "relative" : "absolute", left: 0, top: 0, whiteSpace: "nowrap",
          opacity: k === i ? 1 : 0, transform: k === i ? "translateY(0)" : "translateY(10px)",
          transition: "opacity .45s ease, transform .45s ease",
        }}>{t}</span>
      ))}
    </span>
  );
}

const frame = "flex h-full flex-col overflow-hidden rounded-[20px] border border-[var(--color-border)] bg-[var(--color-bg-panel)]";
const caption = "px-5 pb-5 pt-3 text-sm font-normal leading-[1.65] text-[var(--color-text-secondary)]";

/* Readout tiles below each visual: big number + unit + small label, symmetrical */
function Tiles({ items }: { items: { value: string; label: string; color?: string }[] }) {
  return (
    <div className="grid gap-2 px-4 pt-3" style={{ gridTemplateColumns: `repeat(${items.length},minmax(0,1fr))` }}>
      {items.map((t) => (
        <div key={t.label} className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-primary)] px-2 py-3 text-center">
          <div className="text-xl font-semibold tabular-nums" style={{ color: t.color ?? "var(--color-text-primary)" }}>{t.value}</div>
          <div className="mt-0.5 text-[11px] font-medium uppercase tracking-[.08em] text-[var(--color-text-muted)]">{t.label}</div>
        </div>
      ))}
    </div>
  );
}
const LBL = { fontSize: 12, fontWeight: 600 } as const;
const SUB = { fontSize: 11 } as const;

/* ---------- Closed loop: snake layout, nothing squeezed ---------- */
export function ClosedLoopVisual({ compact = false }: { compact?: boolean }) {
  const [pv, setPv] = useState(62);
  const ma = 4 + (pv / 100) * 16;
  const box = (x: number, y: number, title: string, sub: string, color: string) => (
    <g>
      <rect x={x} y={y} width="92" height="54" rx="12" fill="#0e1626" stroke={color} strokeWidth="2" />
      <text x={x + 46} y={y + 24} textAnchor="middle" {...LBL} fill={color}>{title}</text>
      <text x={x + 46} y={y + 42} textAnchor="middle" {...SUB} fill="#9fb0c6">{sub}</text>
    </g>
  );
  return (
    <figure className={frame} aria-label="Animated closed control loop from transmitter to DCS and control valve">
      <svg viewBox="0 0 360 412" className="block w-full" role="img">
        {/* Row 1: tank -> transmitter */}
        <rect x="16" y="20" width="88" height="104" rx="12" fill="#0e1626" stroke="#3b82f6" strokeWidth="2" />
        <rect x="20" y={120 - pv * 0.92} width="80" height={pv * 0.92} rx="8" fill="#0ea5e9" opacity=".8" style={{ transition: "all .4s ease" }} />
        <text x="60" y="44" textAnchor="middle" {...LBL} fill="#e6edf7">TANK</text>
        <text x="60" y="112" textAnchor="middle" fontSize="17" fontWeight="700" fill="#ffffff">{pv}%</text>
        <path d="M104 72 H148" stroke="#00e5ff" strokeWidth="3" className="flow-line" />
        {box(148, 45, "LT", "Transmitter", "#00e5ff")}
        {/* wire right then down to row 2 */}
        <path d="M240 72 H316 V150" stroke="#00e5ff" strokeWidth="3" fill="none" className="flow-line" />
        <path d="M240 84 H304 V150" stroke="#ffb020" strokeWidth="2" fill="none" className="flow-line-slow" />
        <text x="278" y="58" textAnchor="middle" {...SUB} fill="#ffb020">HART</text>
        <text x="278" y="126" textAnchor="middle" {...SUB} fill="#9fb0c6">same 2 wires</text>
        {/* Row 2 right -> left: JB -> Marshalling -> DCS */}
        {box(252, 150, "JB", "Junction box", "#ffb020")}
        <path d="M252 177 H228" stroke="#00e5ff" strokeWidth="3" className="flow-line" />
        {box(136, 150, "MARSH", "Marshalling", "#c86bff")}
        <path d="M136 177 H112" stroke="#00e5ff" strokeWidth="3" className="flow-line" />
        {box(16, 150, "DCS", "Control room", "#00e676")}
        {/* Row 3: DCS output (amber) down to positioner, then big recognisable control valve */}
        <path d="M48 204 V286" stroke="#ffb020" strokeWidth="3" fill="none" className="flow-line" />
        <text x="48" y="232" textAnchor="middle" {...SUB} fill="#ffb020">DCS output</text>
        {/* positioner box on the side of the valve */}
        <rect x="12" y="286" width="72" height="46" rx="10" fill="#0e1626" stroke="#ffb020" strokeWidth="2" />
        <text x="48" y="306" textAnchor="middle" {...LBL} fill="#ffb020">Positioner</text>
        <text x="48" y="322" textAnchor="middle" {...SUB} fill="#9fb0c6">{ma.toFixed(1)} mA</text>
        {/* air tube: positioner -> actuator dome */}
        <path d="M84 300 H112 V262" stroke="#38bdf8" strokeWidth="2.5" fill="none" className="flow-line-slow" />
        {/* process pipe through the valve, flow left -> right */}
        <path d="M96 360 H330" stroke="#5b7aa6" strokeWidth="14" strokeLinecap="round" />
        <path d="M100 360 H326" stroke={pv === 0 ? "#334155" : "#00e676"} strokeWidth="5" className={pv === 0 ? "" : "flow-line"} />
        <path d="M312 352 l14 8 -14 8 z" fill={pv === 0 ? "#5b7aa6" : "#00e676"} />
        {/* inlet / outlet flanges with bolt dots */}
        {[128, 268].map((fx) => (
          <g key={fx}>
            <rect x={fx} y="338" width="14" height="44" rx="3" fill="#94a3b8" stroke="#64748b" strokeWidth="1.5" />
            {[346, 360, 374].map((by) => <circle key={by} cx={fx + 7} cy={by} r="2.4" fill="#0b1220" />)}
          </g>
        ))}
        {/* globe valve body: round body, seat, plug lifting with opening */}
        <ellipse cx="205" cy="360" rx="46" ry="34" fill="#1e293b" stroke="#ff6b35" strokeWidth="3" />
        <path d="M178 372 h54 l-8 10 h-38 z" fill="#64748b" />
        <g style={{ transform: `translateY(${-pv * 0.16}px)`, transition: "transform .4s ease" }}>
          <path d="M188 356 h34 l-6 14 h-22 z" fill="#ffb020" stroke="#ff6b35" strokeWidth="2" />
        </g>
        {pv > 0 && <rect x="192" y={368 - pv * 0.16} width="26" height={pv * 0.16} fill="#00e676" opacity=".85" style={{ transition: "all .4s ease" }} />}
        {/* bonnet + yoke arms */}
        <path d="M192 330 h26 l4 14 h-34 z" fill="#94a3b8" stroke="#64748b" strokeWidth="1.5" />
        <path d="M176 330 V286 M234 330 V286" stroke="#94a3b8" strokeWidth="7" strokeLinecap="round" />
        {/* stem moves up as valve opens */}
        <line x1="205" y1="286" x2="205" y2={348 - pv * 0.16} stroke="#e6edf7" strokeWidth="6" strokeLinecap="round" style={{ transition: "all .4s ease" }} />
        {/* diaphragm actuator: big dome with rim + bolts */}
        <path d="M150 286 a55 34 0 0 1 110 0 z" fill="#ff6b35" stroke="#ffb020" strokeWidth="2.5" />
        <rect x="146" y="284" width="118" height="10" rx="5" fill="#c2410c" stroke="#ffb020" strokeWidth="1.5" />
        {[162, 186, 205, 224, 248].map((bx) => <circle key={bx} cx={bx} cy="289" r="2.6" fill="#0b1220" />)}
        <text x="205" y="272" textAnchor="middle" {...LBL} fill="#ffffff">Actuator</text>
        {/* label in clear space below the pipe */}
        <text x="205" y="404" textAnchor="middle" {...LBL} fill="#ff6b35">Control valve — opens {pv}% to hold the level</text>
      </svg>
      <Tiles items={[
        { value: `${pv}%`, label: "Tank level", color: "#38bdf8" },
        { value: `${ma.toFixed(1)} mA`, label: "Signal", color: "#00e5ff" },
        { value: `${pv}%`, label: "Valve open", color: "#ff6b35" },
      ]} />
      {!compact && (
        <div className="px-4 pt-2">
          <label className="text-sm font-medium text-[var(--color-text-primary)]">Try it — tank level: {pv}%</label>
          <input type="range" min={0} max={100} value={pv} onChange={(e) => setPv(+e.target.value)}
            className="h-11 w-full accent-[#00e5ff]" aria-label="Tank level percent" />
        </div>
      )}
      <figcaption className={caption}>
        <b className="font-semibold text-[var(--color-text-primary)]">In 10 seconds:</b> level goes Tank → Transmitter → Junction box → Marshalling → DCS as 4–20 mA. HART rides on the same two wires. The DCS drives the valve to hold level.
      </figcaption>
    </figure>
  );
}

/* ---------- Control valve: big canvas, labels in empty space ---------- */
export function ControlValveVisual() {
  const [cmd, setCmd] = useState(50);
  const lift = (cmd / 100) * 36;
  return (
    <figure className={frame} aria-label="Interactive control valve showing plug lifting from seat">
      <svg viewBox="0 0 360 320" className="block w-full" role="img">
        <defs>
          <linearGradient id="act" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffd9a0" /><stop offset=".5" stopColor="#ff6b35" /><stop offset="1" stopColor="#c2410c" />
          </linearGradient>
        </defs>
        {/* positioner top-left, clear space */}
        <rect x="16" y="24" width="92" height="52" rx="12" fill="#0e1626" stroke="#ffb020" strokeWidth="2" />
        <text x="62" y="46" textAnchor="middle" {...LBL} fill="#ffb020">Positioner</text>
        <text x="62" y="65" textAnchor="middle" {...SUB} fill="#e6edf7">{(4 + cmd * 0.16).toFixed(1)} mA in</text>
        <path d="M108 44 C128 36 140 34 152 34" stroke="#ffb020" strokeWidth="2" fill="none" className="flow-line-slow" />
        {/* actuator dome */}
        <path d="M116 76 a62 40 0 0 1 124 0 z" fill="url(#act)" stroke="#ffb020" strokeWidth="2" />
        <text x="178" y="66" textAnchor="middle" {...LBL} fill="#1a0e02">Actuator</text>
        {/* yoke */}
        <path d="M132 76 L150 150 M224 76 L206 150" stroke="#8fb0d8" strokeWidth="7" />
        <text x="104" y="122" textAnchor="end" {...SUB} fill="#9fb0c6">stem</text>
        <line x1="108" y1="118" x2="168" y2="118" stroke="#5b7aa6" strokeWidth="1.5" />
        {/* moving stem + plug */}
        <g style={{ transform: `translateY(${-lift}px)`, transition: "transform .7s cubic-bezier(.4,0,.2,1)" }}>
          <rect x="172" y="76" width="12" height="104" fill="#e6edf7" />
          <path d="M152 180 h52 l-12 26 h-28 z" fill="#ff3d5c" stroke="#ffffff" strokeWidth="1.5" />
        </g>
        {/* body, flanges, seat */}
        <rect x="108" y="168" width="140" height="66" rx="10" fill="#0e1626" stroke="#3b82f6" strokeWidth="2" />
        <rect x="88" y="182" width="20" height="38" rx="4" fill="#5b7aa6" />
        <rect x="248" y="182" width="20" height="38" rx="4" fill="#5b7aa6" />
        <path d="M154 206 h48 l-8 14 h-32 z" fill="#e6edf7" />
        <rect x="162" y={206 - lift} width="32" height={Math.max(0, lift)} fill="#00e676" opacity={cmd === 0 ? 0 : 0.85}
          style={{ transition: "all .7s cubic-bezier(.4,0,.2,1)" }} />
        <path d="M88 201 H268" stroke={cmd === 0 ? "#5b7aa6" : "#00e676"} strokeWidth="5" className={cmd === 0 ? "" : "flow-line"} />
        <text x="88" y="258" {...SUB} fill="#9fb0c6">flow in</text>
        <text x="268" y="258" textAnchor="end" {...SUB} fill="#9fb0c6">flow out</text>
        <text x="178" y="282" textAnchor="middle" {...LBL} fill={cmd === 0 ? "#ff3d5c" : "#00e676"}>
          {cmd === 0 ? "CLOSED — plug sealed, no flow" : `OPEN ${cmd}% — flow through the gap`}
        </text>
        <text x="178" y="304" textAnchor="middle" {...SUB} fill="#9fb0c6">plug lifts off the seat as command rises</text>
        {/* travel scale right, clear of body */}
        <text x="316" y="96" textAnchor="middle" {...SUB} fill="#9fb0c6">Travel</text>
        <rect x="298" y="104" width="36" height="132" rx="8" fill="#f2f7ff" />
        {[0, 25, 50, 75, 100].map((v) => (
          <g key={v}>
            <line x1="298" y1={236 - v * 1.32} x2="312" y2={236 - v * 1.32} stroke="#12203c" strokeWidth="2" />
            <text x="330" y={240 - v * 1.32} textAnchor="middle" fontSize="11" fontWeight="700" fill="#12203c">{v}</text>
          </g>
        ))}
        <path d={`M294 ${236 - cmd * 1.32} l-14 -8 v16 z`} fill="#ff3d5c" style={{ transition: "all .7s cubic-bezier(.4,0,.2,1)" }} />
      </svg>
      <Tiles items={[
        { value: `${cmd}%`, label: "Command" },
        { value: `${cmd}%`, label: "Actual travel", color: "#ff6b35" },
        { value: `${(4 + cmd * 0.16).toFixed(1)} mA`, label: "Signal", color: "#ffb020" },
      ]} />
      <div className="flex gap-2 px-4 pt-3">
        {[0, 25, 50, 70, 100].map((v) => (
          <button key={v} onClick={() => setCmd(v)} aria-pressed={cmd === v}
            className={`min-h-[48px] flex-1 rounded-xl text-base font-semibold active:scale-95 ${cmd === v ? "bg-[#ff6b35] text-black" : "border border-[var(--color-border)] text-[var(--color-text-primary)]"}`}>
            {v}%
          </button>
        ))}
      </div>
      <div className="px-4 pt-1">
        <input type="range" min={0} max={100} value={cmd} onChange={(e) => setCmd(+e.target.value)}
          className="h-11 w-full accent-[#ff6b35]" aria-label="Valve command percent" />
      </div>
      <figcaption className={caption}>
        <b className="font-semibold text-[var(--color-text-primary)]">Test yourself:</b> tap 0% — plug seals the seat, flow stops. Tap 70% — stem and plug lift, green gap opens, red pointer climbs the travel scale.
      </figcaption>
    </figure>
  );
}

/* ---------- Compressor + MMS ---------- */
export function CompressorVisual() {
  const [speed, setSpeed] = useState(60);
  const rms = +(1.2 + speed * 0.045).toFixed(1);
  const ok = rms < 4.5;
  return (
    <figure className={frame} aria-label="Running compressor with MMS vibration monitoring">
      <svg viewBox="0 0 360 262" className="block w-full" role="img">
        <rect x="16" y="196" width="328" height="14" rx="4" fill="#2e4c7e" />
        {/* motor */}
        <rect x="16" y="118" width="96" height="78" rx="14" fill="#0e1626" stroke="#00b4ff" strokeWidth="2" />
        <text x="64" y="152" textAnchor="middle" {...LBL} fill="#00b4ff">Motor</text>
        <text x="64" y="172" textAnchor="middle" {...SUB} fill="#9fb0c6">{Math.round(speed * 50)} rpm</text>
        <rect x="112" y="146" width="30" height="18" fill="#ffb020" />
        <text x="127" y="188" textAnchor="middle" {...SUB} fill="#9fb0c6">coupling</text>
        {/* compressor */}
        <circle cx="196" cy="152" r="54" fill="#0e1626" stroke="#ff6b35" strokeWidth="3" />
        <g className="spin-slow" style={{ transformOrigin: "196px 152px", animationDuration: `${Math.max(0.6, 3 - speed / 40)}s` }}>
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <path key={a} d="M196 152 L196 108 A44 44 0 0 1 224 124 Z" fill="#ff6b35" opacity=".8" transform={`rotate(${a} 196 152)`} />
          ))}
        </g>
        <circle cx="196" cy="152" r="11" fill="#e6edf7" />
        <text x="196" y="232" textAnchor="middle" {...LBL} fill="#ff6b35">Compressor</text>
        {/* MMS probe + monitor, top right clear space */}
        <circle cx="238" cy="112" r="8" fill="#c86bff" />
        <text x="238" y="94" textAnchor="middle" {...SUB} fill="#c86bff">probe</text>
        <path d="M246 108 C268 92 278 84 292 78" stroke="#c86bff" strokeWidth="2" fill="none" className="flow-line" />
        <rect x="268" y="20" width="76" height="58" rx="12" fill="#0a1426" stroke="#c86bff" strokeWidth="2" />
        <text x="306" y="42" textAnchor="middle" {...SUB} fill="#c86bff">MMS monitor</text>
        <text x="306" y="66" textAnchor="middle" fontSize="16" fontWeight="700" fill={ok ? "#00e676" : "#ff3d5c"}>{rms.toFixed(1)} mm/s</text>
        {/* vibration bars with axis + trip line */}
        <text x="306" y="112" textAnchor="middle" {...SUB} fill="#9fb0c6">vibration</text>
        <line x1="268" y1="140" x2="344" y2="140" stroke="#ff3d5c" strokeWidth="1.5" strokeDasharray="5 4" />
        <text x="344" y="134" textAnchor="end" fontSize="11" fill="#ff3d5c">trip</text>
        {[0, 1, 2, 3, 4, 5].map((k) => {
          const h = 10 + ((k * 7 + speed) % 30);
          return <rect key={k} x={272 + k * 12} y={196 - h} width="8" height={h} rx="2"
            fill={ok ? "#00e676" : "#ff3d5c"} className="vib-bar" style={{ animationDelay: `${k * 0.12}s` }} />;
        })}
        <line x1="268" y1="196" x2="344" y2="196" stroke="#5b7aa6" strokeWidth="2" />
        <text x="306" y="232" textAnchor="middle" {...SUB} fill="#9fb0c6">mm/s bars</text>
      </svg>
      <Tiles items={[
        { value: `${Math.round(speed * 50)}`, label: "Speed rpm", color: "#00b4ff" },
        { value: `${rms.toFixed(1)} mm/s`, label: "Vibration", color: ok ? "#00e676" : "#ff3d5c" },
        { value: ok ? "Healthy" : "Trip risk", label: "Status", color: ok ? "#00e676" : "#ff3d5c" },
      ]} />
      <div className="px-4 pt-2">
        <label className="text-sm font-medium text-[var(--color-text-primary)]">Try it — machine speed: {speed}%</label>
        <input type="range" min={0} max={100} value={speed} onChange={(e) => setSpeed(+e.target.value)}
          className="h-11 w-full accent-[#c86bff]" aria-label="Compressor speed percent" />
      </div>
      <figcaption className={caption}>
        <b className="font-semibold text-[var(--color-text-primary)]">In 10 seconds:</b> MMS probes watch shaft vibration continuously. Green = healthy. Push speed high — vibration rises toward the trip line. That early warning saves the machine.
      </figcaption>
    </figure>
  );
}

/* ---------- PID chart ---------- */
export function PidVisual() {
  const [gain, setGain] = useState(50);
  const paths: Record<string, string> = {
    low: "M60 196 C130 194 180 158 228 128 C276 100 312 88 336 86",
    mid: "M60 196 C118 192 158 108 208 82 C248 62 296 76 336 78",
    high: "M60 196 C108 190 136 52 176 44 C214 36 230 118 260 112 C290 106 304 66 336 74",
  };
  const key = gain < 34 ? "low" : gain < 72 ? "mid" : "high";
  const note = key === "low" ? "Gain too low — slow, lazy response." : key === "mid" ? "Well tuned — fast rise, small overshoot, settles." : "Gain too high — big overshoot, oscillation, trip risk.";
  return (
    <figure className={frame} aria-label="PID tuning chart with labelled axes">
      <svg viewBox="0 0 360 252" className="block w-full" role="img">
        {[36, 76, 116, 156, 196].map((y) => (
          <line key={y} x1="60" y1={y} x2="336" y2={y} stroke="#2e4c7e" strokeWidth="1" opacity=".55" />
        ))}
        <line x1="60" y1="80" x2="336" y2="80" stroke="#00e676" strokeWidth="2" strokeDasharray="7 5" />
        <path d={paths[key]} fill="none" stroke="#00e5ff" strokeWidth="4" strokeLinecap="round" className="pid-line" key={key} />
        <line x1="60" y1="28" x2="60" y2="196" stroke="#e6edf7" strokeWidth="2" />
        <line x1="60" y1="196" x2="336" y2="196" stroke="#e6edf7" strokeWidth="2" />
        <text x="20" y="112" fontSize="12" fontWeight="600" fill="#e6edf7" transform="rotate(-90 20 112)" textAnchor="middle">PV % — process value</text>
        <text x="198" y="222" textAnchor="middle" fontSize="12" fontWeight="600" fill="#e6edf7">TIME →</text>
        {[0, 25, 50, 75, 100].map((v) => (
          <text key={v} x="52" y={200 - v * 1.6} textAnchor="end" fontSize="11" fill="#9fb0c6">{v}</text>
        ))}
        {[0, 30, 60, 90].map((t) => (
          <text key={t} x={60 + t * 3.07} y="212" textAnchor="middle" fontSize="11" fill="#9fb0c6">{t}s</text>
        ))}
      </svg>
      <div className="flex flex-wrap gap-x-5 gap-y-1 px-5 pt-1 text-sm text-[var(--color-text-secondary)]">
        <span><span className="mr-2 inline-block h-[3px] w-6 align-middle bg-[#00e5ff]" />Process value</span>
        <span><span className="mr-2 inline-block h-[3px] w-6 align-middle bg-[#00e676]" />Setpoint 60%</span>
      </div>
      <Tiles items={[
        { value: `${gain}`, label: "Gain Kp", color: "#00e5ff" },
        { value: "60%", label: "Setpoint", color: "#00e676" },
        { value: key === "low" ? "Slow" : key === "mid" ? "Tuned" : "Oscillating", label: "Response" },
      ]} />
      <div className="px-4 pt-2">
        <label className="text-sm font-medium text-[var(--color-text-primary)]">Try it — controller gain Kp: {gain}</label>
        <input type="range" min={0} max={100} value={gain} onChange={(e) => setGain(+e.target.value)}
          className="h-11 w-full accent-[#00e5ff]" aria-label="PID gain" />
        <p className="pb-1 text-sm font-medium text-[var(--color-accent-cyan)]">{note}</p>
      </div>
      <figcaption className={caption}>
        <b className="font-semibold text-[var(--color-text-primary)]">In 10 seconds:</b> PID pushes the process value (cyan) to setpoint (green dashed). Too little gain is slow; too much oscillates. Good tuning settles fast and calm.
      </figcaption>
    </figure>
  );
}
