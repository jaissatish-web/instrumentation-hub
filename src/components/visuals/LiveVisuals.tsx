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
const caption = "px-5 pb-5 pt-2 text-sm font-normal leading-[1.65] text-[var(--color-text-secondary)]";

/* ---------- Closed loop: transmitter -> JB -> marshalling -> DCS -> valve ---------- */
export function ClosedLoopVisual({ compact = false }: { compact?: boolean }) {
  const [pv, setPv] = useState(62);
  const ma = 4 + (pv / 100) * 16;
  const boxes = [
    { x: 8, label: "LT", sub: "Transmitter", color: "#00e5ff" },
    { x: 88, label: "JB", sub: "Junction box", color: "#ffb020" },
    { x: 168, label: "MARSH", sub: "Marshalling", color: "#c86bff" },
    { x: 248, label: "DCS", sub: "Control room", color: "#00e676" },
  ];
  return (
    <figure className={frame} aria-label="Animated closed control loop from transmitter to DCS and control valve">
      <svg viewBox="0 0 360 150" className="block w-full" role="img">
        <defs>
          <linearGradient id="steel" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#e8f1fc" /><stop offset=".5" stopColor="#8fb0d8" /><stop offset="1" stopColor="#5b7aa6" />
          </linearGradient>
        </defs>
        {/* tank + transmitter */}
        <rect x="10" y="18" width="44" height="64" rx="8" fill="#12203c" stroke="#2e4c7e" strokeWidth="2" />
        <rect x="13" y={82 - pv * 0.55} width="38" height={pv * 0.55} rx="5" fill="#00b4ff" opacity=".75" style={{ transition: "all .4s ease" }} />
        <text x="32" y="98" textAnchor="middle" fontSize="9" fill="#b9cbe4">TANK {pv}%</text>
        {/* signal path */}
        <path d="M54 50 H330" stroke="#00e5ff" strokeWidth="3" fill="none" className="flow-line" />
        <path d="M54 62 H330" stroke="#ffb020" strokeWidth="2" fill="none" className="flow-line-slow" />
        <text x="190" y="40" textAnchor="middle" fontSize="10" fontWeight="700" fill="#00e5ff">4–20 mA · {ma.toFixed(1)} mA</text>
        <text x="190" y="78" textAnchor="middle" fontSize="9" fill="#ffb020">HART on same pair</text>
        {boxes.map((b) => (
          <g key={b.label}>
            <rect x={b.x + 34} y="86" width="52" height="34" rx="8" fill="#12203c" stroke={b.color} strokeWidth="2" />
            <text x={b.x + 60} y="101" textAnchor="middle" fontSize="11" fontWeight="600" fill={b.color}>{b.label}</text>
            <text x={b.x + 60} y="114" textAnchor="middle" fontSize="7.5" fill="#b9cbe4">{b.sub}</text>
            <line x1={b.x + 60} y1="62" x2={b.x + 60} y2="86" stroke={b.color} strokeWidth="2" className="flow-line" />
          </g>
        ))}
        {/* valve at right */}
        <g>
          <path d="M322 18 h28 l-14 16 z" fill="url(#steel)" stroke="#e8f1fc" />
          <line x1="336" y1="34" x2="336" y2={44 + pv * 0.18} stroke="#ff6b35" strokeWidth="4" style={{ transition: "all .4s ease" }} />
          <path d="M318 62 h36 l-8 14 h-20 z" fill="#ff6b35" />
          <text x="336" y="92" textAnchor="middle" fontSize="8" fill="#ff6b35">VALVE {pv}%</text>
        </g>
      </svg>
      {!compact && (
        <div className="px-4 pb-2">
          <label className="text-sm font-medium text-[var(--color-text-primary)]">Try it — tank level: {pv}%</label>
          <input type="range" min={0} max={100} value={pv} onChange={(e) => setPv(+e.target.value)}
            className="h-11 w-full accent-[#00e5ff]" aria-label="Tank level percent" />
        </div>
      )}
      <figcaption className={caption}>
        <b className="text-[var(--color-text-primary)]">In 10 seconds:</b> the transmitter sends level as 4–20 mA through the junction box and marshalling cabinet to the DCS. HART rides on the same two wires. The DCS drives the valve to hold level.
      </figcaption>
    </figure>
  );
}

/* ---------- Control valve with plug/seat gap + travel scale ---------- */
export function ControlValveVisual() {
  const [cmd, setCmd] = useState(50);
  const lift = (cmd / 100) * 34; // px plug lift
  return (
    <figure className={frame} aria-label="Interactive control valve showing plug lifting from seat">
      <svg viewBox="0 0 360 210" className="block w-full" role="img">
        <defs>
          <linearGradient id="act" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffd9a0" /><stop offset=".5" stopColor="#ff6b35" /><stop offset="1" stopColor="#c2410c" />
          </linearGradient>
        </defs>
        {/* actuator */}
        <ellipse cx="160" cy="34" rx="62" ry="24" fill="url(#act)" stroke="#ffb020" strokeWidth="2" />
        <text x="160" y="38" textAnchor="middle" fontSize="10" fontWeight="600" fill="#1a0e02">DIAPHRAGM ACTUATOR</text>
        {/* yoke + stem */}
        <path d="M118 52 L140 108 M202 52 L180 108" stroke="#8fb0d8" strokeWidth="6" />
        <g style={{ transform: `translateY(${-lift}px)`, transition: "transform .7s cubic-bezier(.4,0,.2,1)" }}>
          <rect x="155" y="52" width="10" height="78" fill="#e8f1fc" />
          {/* plug */}
          <path d="M138 130 h44 l-10 22 h-24 z" fill="#ff3d5c" stroke="#fff" strokeWidth="1.5" />
        </g>
        {/* body + seat + flanges */}
        <path d="M96 118 h128 v44 h-128 z" fill="#12203c" stroke="#2e4c7e" strokeWidth="2" />
        <rect x="78" y="126" width="18" height="28" fill="#5b7aa6" />
        <rect x="224" y="126" width="18" height="28" fill="#5b7aa6" />
        <path d="M140 152 h40 l-6 10 h-28 z" fill="#e8f1fc" />
        <text x="160" y="180" textAnchor="middle" fontSize="9" fill="#b9cbe4">SEAT</text>
        {/* flow gap glow */}
        <rect x="146" y={152 - lift} width="28" height={Math.max(0, lift)} fill="#00e676" opacity={cmd === 0 ? 0 : 0.85}
          style={{ transition: "all .7s cubic-bezier(.4,0,.2,1)" }} />
        <path d="M84 140 H236" stroke={cmd === 0 ? "#5b7aa6" : "#00e676"} strokeWidth="5" className={cmd === 0 ? "" : "flow-line"} />
        <text x="160" y="200" textAnchor="middle" fontSize="10" fontWeight="700" fill={cmd === 0 ? "#ff3d5c" : "#00e676"}>
          {cmd === 0 ? "CLOSED — plug sealed on seat, no flow" : `OPEN ${cmd}% — plug lifted, flow through gap`}
        </text>
        {/* travel scale */}
        <g>
          <rect x="286" y="52" width="34" height="110" rx="6" fill="#f2f7ff" />
          {[0, 25, 50, 75, 100].map((v) => (
            <g key={v}>
              <line x1="286" y1={162 - v * 1.1} x2="300" y2={162 - v * 1.1} stroke="#12203c" strokeWidth="2" />
              <text x="314" y={166 - v * 1.1} fontSize="9" fontWeight="700" fill="#12203c">{v}</text>
            </g>
          ))}
          <path d={`M282 ${162 - cmd * 1.1} l-12 -7 v14 z`} fill="#ff3d5c" style={{ transition: "all .7s cubic-bezier(.4,0,.2,1)" }} />
          <text x="303" y="44" textAnchor="middle" fontSize="9" fontWeight="600" fill="#b9cbe4">TRAVEL %</text>
        </g>
        {/* positioner */}
        <rect x="36" y="52" width="56" height="34" rx="8" fill="#12203c" stroke="#ffb020" strokeWidth="2" />
        <text x="64" y="66" textAnchor="middle" fontSize="8" fontWeight="600" fill="#ffb020">POSITIONER</text>
        <text x="64" y="79" textAnchor="middle" fontSize="9" fill="#f2f7ff">{(4 + cmd * 0.16).toFixed(1)} mA</text>
        <path d="M92 60 C120 44 130 40 150 34" stroke="#ffb020" strokeWidth="2" fill="none" className="flow-line-slow" />
      </svg>
      <div className="flex flex-wrap gap-2 px-4 pb-2">
        {[0, 25, 50, 70, 100].map((v) => (
          <button key={v} onClick={() => setCmd(v)} aria-pressed={cmd === v}
            className={`min-h-[44px] flex-1 rounded-xl px-3 text-base font-semibold active:scale-95 ${cmd === v ? "bg-[#ff6b35] text-black" : "border border-[var(--color-border-light)] text-[var(--color-text-primary)]"}`}>
            {v}%
          </button>
        ))}
      </div>
      <div className="px-4 pb-2">
        <input type="range" min={0} max={100} value={cmd} onChange={(e) => setCmd(+e.target.value)}
          className="h-11 w-full accent-[#ff6b35]" aria-label="Valve command percent" />
      </div>
      <figcaption className={caption}>
        <b className="text-[var(--color-text-primary)]">Test yourself:</b> tap 0% — plug seals the seat, flow stops. Tap 70% — stem and plug lift together, green gap opens, red pointer climbs the travel scale.
      </figcaption>
    </figure>
  );
}

/* ---------- Compressor + MMS vibration ---------- */
export function CompressorVisual() {
  const [speed, setSpeed] = useState(60);
  const rms = (1.2 + speed * 0.045).toFixed(1);
  const ok = +rms < 4.5;
  return (
    <figure className={frame} aria-label="Running compressor with MMS vibration monitoring">
      <svg viewBox="0 0 360 170" className="block w-full" role="img">
        <rect x="30" y="118" width="300" height="14" rx="4" fill="#2e4c7e" />
        {/* motor */}
        <rect x="36" y="62" width="86" height="56" rx="12" fill="#12203c" stroke="#00b4ff" strokeWidth="2" />
        <text x="79" y="86" textAnchor="middle" fontSize="10" fontWeight="600" fill="#00b4ff">MOTOR</text>
        <text x="79" y="102" textAnchor="middle" fontSize="9" fill="#b9cbe4">{Math.round(speed * 50)} rpm</text>
        {/* coupling + compressor */}
        <rect x="122" y="82" width="34" height="16" fill="#ffb020" />
        <circle cx="216" cy="90" r="46" fill="#12203c" stroke="#ff6b35" strokeWidth="3" />
        <g className="spin-slow" style={{ transformOrigin: "216px 90px", animationDuration: `${Math.max(0.6, 3 - speed / 40)}s` }}>
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <path key={a} d="M216 90 L216 52 A38 38 0 0 1 240 66 Z" fill="#ff6b35" opacity=".8" transform={`rotate(${a} 216 90)`} />
          ))}
        </g>
        <circle cx="216" cy="90" r="10" fill="#e8f1fc" />
        <text x="216" y="152" textAnchor="middle" fontSize="9" fontWeight="700" fill="#ff6b35">CENTRIFUGAL COMPRESSOR</text>
        {/* MMS probe + monitor */}
        <circle cx="262" cy="58" r="7" fill="#c86bff" />
        <path d="M262 58 C292 44 300 40 316 40" stroke="#c86bff" strokeWidth="2" fill="none" className="flow-line" />
        <rect x="286" y="18" width="66" height="48" rx="8" fill="#0a1426" stroke="#c86bff" strokeWidth="2" />
        <text x="319" y="34" textAnchor="middle" fontSize="8" fontWeight="600" fill="#c86bff">MMS VIB</text>
        <text x="319" y="52" textAnchor="middle" fontSize="13" fontWeight="700" fill={ok ? "#00e676" : "#ff3d5c"}>{rms} mm/s</text>
        {/* vibration bars */}
        {[0, 1, 2, 3, 4, 5].map((k) => (
          <rect key={k} x={292 + k * 10} y={104 - (8 + ((k * 7 + speed) % 22))} width="6"
            height={8 + ((k * 7 + speed) % 22)} rx="2" fill={ok ? "#00e676" : "#ff3d5c"} className="vib-bar"
            style={{ animationDelay: `${k * 0.12}s` }} />
        ))}
      </svg>
      <div className="px-4 pb-2">
        <label className="text-sm font-medium text-[var(--color-text-primary)]">Try it — machine speed: {speed}%</label>
        <input type="range" min={0} max={100} value={speed} onChange={(e) => setSpeed(+e.target.value)}
          className="h-11 w-full accent-[#c86bff]" aria-label="Compressor speed percent" />
      </div>
      <figcaption className={caption}>
        <b className="text-[var(--color-text-primary)]">In 10 seconds:</b> MMS probes watch shaft vibration continuously. Green = healthy. Push speed high — vibration rises toward trip. That early warning saves the machine.
      </figcaption>
    </figure>
  );
}

/* ---------- PID chart with labelled axes ---------- */
export function PidVisual() {
  const [gain, setGain] = useState(50);
  const paths: Record<string, string> = {
    low: "M52 150 C120 148 170 120 220 96 C270 74 310 66 336 64",
    mid: "M52 150 C110 146 150 84 200 62 C240 46 290 58 336 60",
    high: "M52 150 C100 144 128 40 168 34 C205 28 222 92 252 88 C282 84 296 52 336 58",
  };
  const key = gain < 34 ? "low" : gain < 72 ? "mid" : "high";
  const note = key === "low" ? "Gain too low — slow, lazy response." : key === "mid" ? "Well tuned — fast rise, small overshoot, settles." : "Gain too high — big overshoot, oscillation, trip risk.";
  return (
    <figure className={frame} aria-label="PID tuning chart with labelled axes">
      <svg viewBox="0 0 360 190" className="block w-full" role="img">
        {[40, 70, 100, 130, 160].map((y) => (
          <line key={y} x1="52" y1={y} x2="336" y2={y} stroke="#2e4c7e" strokeWidth="1" opacity=".55" />
        ))}
        <line x1="52" y1="60" x2="336" y2="60" stroke="#00e676" strokeWidth="2" strokeDasharray="7 5" />
        <text x="330" y="52" textAnchor="end" fontSize="10" fontWeight="600" fill="#00e676">SETPOINT 60%</text>
        <path d={paths[key]} fill="none" stroke="#00e5ff" strokeWidth="4" strokeLinecap="round" className="pid-line" key={key} />
        {/* axes */}
        <line x1="52" y1="20" x2="52" y2="160" stroke="#e8f1fc" strokeWidth="2" />
        <line x1="52" y1="160" x2="336" y2="160" stroke="#e8f1fc" strokeWidth="2" />
        <text x="16" y="95" fontSize="10" fontWeight="600" fill="#f2f7ff" transform="rotate(-90 16 95)" textAnchor="middle">PV % (process value)</text>
        <text x="194" y="182" textAnchor="middle" fontSize="10" fontWeight="600" fill="#f2f7ff">TIME →</text>
        {[0, 25, 50, 75, 100].map((v) => (
          <text key={v} x="46" y={164 - v * 1.4} textAnchor="end" fontSize="9" fill="#b9cbe4">{v}</text>
        ))}
      </svg>
      <div className="px-4 pb-2">
        <label className="text-sm font-medium text-[var(--color-text-primary)]">Try it — controller gain Kp: {gain}</label>
        <input type="range" min={0} max={100} value={gain} onChange={(e) => setGain(+e.target.value)}
          className="h-11 w-full accent-[#00e5ff]" aria-label="PID gain" />
        <p className="pb-1 text-sm font-medium text-[var(--color-accent-cyan)]">{note}</p>
      </div>
      <figcaption className={caption}>
        <b className="text-[var(--color-text-primary)]">In 10 seconds:</b> PID pushes the process value (cyan) to setpoint (green dashed). Too little gain is slow; too much oscillates. Good tuning settles fast and calm.
      </figcaption>
    </figure>
  );
}
