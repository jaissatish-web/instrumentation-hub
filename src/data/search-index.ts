// Static search index for Batch 1. Titles/routes mirror src/app/tools/page.tsx
// tool ids and src/app/knowledge/instrumentation article folders.
export interface SearchItem {
  title: string;
  desc: string;
  href: string;
  type: "Tool" | "Learn" | "Blog" | "Page";
  keywords: string;
}

const tool = (id: string, title: string, desc: string, keywords = ""): SearchItem => ({
  title,
  desc,
  href: `/tools#${id}`,
  type: "Tool",
  keywords: `${title} ${desc} ${keywords}`.toLowerCase(),
});

export const toolSearchItems: SearchItem[] = [
  tool("ma", "4-20 mA Signal", "Convert percentage and milliamp both ways", "signal loop percent"),
  tool("pv", "PV Calculator", "mA to engineering units using LRV/URV span", "scaling range"),
  tool("dp", "DP Flow Calculator", "Flow from differential pressure, square-root extraction", "orifice flow"),
  tool("rtd", "RTD Pt100", "Resistance and temperature per IEC 60751", "pt100 ohm temperature"),
  tool("tc", "Thermocouple mV", "Type K mV output from temperature", "type k temperature"),
  tool("cv", "Valve Cv / Kv", "Liquid service flow coefficient", "control valve sizing"),
  tool("ohm", "Ohm's Law", "Solve V, I, R and power from any two values", "voltage current resistance"),
  tool("unit", "Unit Converter", "Pressure, temperature, flow, length and mass", "bar kpa psi"),
  tool("cable", "Cable Sizing", "Voltage drop for instrument copper cable", "voltage drop"),
  tool("cl", "Loop Checklist", "Pre-commissioning checklist with progress tracking", "loop check"),
  tool("pg", "Pressure Gauge Sim", "Interactive Bourdon tube pressure gauge simulation", "pg gauge bourdon"),
  tool("2oo3", "2oo3 Voting", "Two-out-of-three safety voting logic", "sis voting trip"),
  tool("calerr", "Calibration Error", "Error vs percent of span with tolerance check", "tolerance"),
  tool("ce", "Cause & Effect", "C&E matrix verification checklist", "interlock"),
  tool("fatsat", "FAT / SAT", "Factory and site acceptance test checklist", "acceptance test"),
  tool("hart", "HART Commands", "Universal command reference table", "hart communicator"),
  tool("hydro", "Hydrostatic Level", "Level from hydrostatic pressure", "dp level"),
  tool("io", "I/O Spares", "DCS/PLC module count with spare policy", "io count"),
  tool("isa", "ISA Tag Builder", "Simplified ISA 5.1-style instrument tags", "tag number"),
  tool("loopv", "Loop Voltage", "Voltage budget for transmitter loops", "24v loop power"),
  tool("mafault", "mA Fault Finder", "NAMUR NE43-style signal band diagnosis", "fault 3.6 21 ma"),
  tool("pid", "PID Simulator", "First-order process teaching simulation", "pid tuning"),
  tool("pcal", "Pressure Calibrator", "5-point calibration test points", "calibration points"),
  tool("punch", "Punch List", "Track punch items during walkdown", "punch"),
  tool("rtct", "RTD & TC Reference", "Pt100 and Type K/J/T tables and values", "reference table"),
  tool("wetleg", "Wet / Dry Leg", "DP level with reference-leg offset", "wet leg dry leg level"),
];

const learn = (slug: string, title: string, desc: string): SearchItem => ({
  title,
  desc,
  href: `/knowledge/instrumentation/${slug}`,
  type: "Learn",
  keywords: `${title} ${desc}`.toLowerCase(),
});

export const learnSearchItems: SearchItem[] = [
  learn("pressure-gauges", "Pressure Gauges: Complete Engineering Guide", "Bourdon tube, selection, accuracy class, calibration"),
  learn("pressure-transmitters", "Pressure Transmitters: Smart Measurement Guide", "HART, sensing principles, NAMUR NE43, troubleshooting"),
  learn("temperature-gauges", "Temperature Gauges: Bimetallic & Filled-System Guide", "Bimetallic, filled system, thermowell, calibration"),
  learn("4-20ma-signal", "4-20 mA Signal Standard", "Live zero, span and loop basics"),
  learn("dp-flow-calculation", "DP Flow Calculation", "Square-root extraction explained"),
  learn("2oo3-logic", "2oo3 Voting Logic", "Safety voting in simple words"),
  learn("loop-checklist", "Loop Check Checklist", "Field loop checking steps"),
  learn("pressure-transmitter-calibration", "Pressure Transmitter Calibration", "5-point calibration workflow"),
  learn("thermocouple-types", "Thermocouple Types", "Type K, J, T compared"),
  learn("rtd-pt100", "RTD Pt100 Explained", "Resistance temperature measurement"),
];

export const pageSearchItems: SearchItem[] = [
  { title: "All Tools", desc: "26 free field calculators and checklists", href: "/tools", type: "Page", keywords: "tools calculators" },
  { title: "Learn / Study — Smart Instrument Hub", desc: "21 articles in 8 categories, beginner to expert", href: "/knowledge", type: "Page", keywords: "learn study knowledge articles smart instrument hub" },
  { title: "Measurement", desc: "Pressure, temperature, flow and level articles", href: "/knowledge#measurement", type: "Page", keywords: "measurement pressure temperature flow level" },
  { title: "Control Systems", desc: "Loops, PID, DCS and safety logic articles", href: "/knowledge#control", type: "Page", keywords: "control pid dcs safety loops" },
  { title: "Commissioning & Maintenance", desc: "Loop checks, FAT/SAT, records and field proof", href: "/knowledge#commissioning", type: "Page", keywords: "commissioning maintenance fat sat loop check punch" },
  { title: "Blog", desc: "Practical field articles with worked examples", href: "/blog", type: "Page", keywords: "blog articles" },
  { title: "About Satish Kumar Jaiswal", desc: "Senior/Lead I&C commissioning and maintenance engineer, 15+ years", href: "/about", type: "Page", keywords: "satish portfolio about icss commissioning maintenance" },
];
