import type { CSSProperties } from "react";

/* ---- PCB traces + signal flow (midground) — EXPANDED ---- */
function PcbLayer() {
  return (
    <svg className="ece-mid" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {/* faint background traces */}
      <g className="pcb-trace">
        <path d="M0,120 H220 V60 H460 V180 H680" />
        <path d="M1440,200 H1180 V140 H980 V260 H760" />
        <path d="M0,760 H180 V700 H420 V820 H660" />
        <path d="M1440,820 H1200 V760 H960 V660 H780" />
        <path d="M120,0 V160 H300 V320 H520" />
        <path d="M1320,900 V700 H1140 V540 H940" />
        <path d="M0,440 H260 V380 H520 V500 H780" />
        <path d="M1440,460 H1180 V520 H920 V440 H680" />
        <path d="M360,0 V120 H520 V240" />
        <path d="M1080,900 V780 H920 V640" />
        <path d="M0,260 H160 V320 H360 V240" />
        <path d="M1440,600 H1260 V660 H1060" />
        <path d="M700,0 V100 H820 V200" />
        <path d="M740,900 V800 H860 V700" />
        <path d="M0,340 H120 V400 H320" />
        <path d="M1440,340 H1320 V400 H1120" />
        <path d="M0,580 H140 V520 H340" />
        <path d="M1440,580 H1300 V520 H1100" />
        {/* extra dense traces */}
        <path d="M280,380 V440 H440 V380 H600 V320 H760" />
        <path d="M1160,280 V340 H1000 V400 H840" />
        <path d="M480,560 V620 H640 V560 H800" />
        <path d="M960,680 V740 H1120 V680 H1280" />
        <path d="M200,200 V260 H360 V200 H520" />
        <path d="M1240,660 V720 H1080 V660 H920" />
        <path d="M600,80 V140 H760 V80 H920" />
        <path d="M840,820 V760 H1000 V820 H1160" />
      </g>

      <g className="pcb-trace pcb-trace-mid">
        <path d="M60,0 V80 H240 V160 H440" />
        <path d="M1380,0 V80 H1200 V160 H1000" />
        <path d="M80,900 V820 H260 V740 H460" />
        <path d="M1360,900 V820 H1180 V740 H980" />
        <path d="M520,0 V60 H680 V140 H840" />
        <path d="M920,900 V840 H760 V760 H600" />
      </g>

      {/* bright traces carrying signal pulses */}
      <g className="pcb-trace pcb-trace-bright">
        <path id="trace-a" d="M0,340 H240 V280 H480 V400 H740 V340 H1000" />
        <path id="trace-b" d="M1440,560 H1180 V620 H920 V500 H660 V560 H380" />
        <path id="trace-c" d="M200,0 V140 H360 V260 H560 V180 H760" />
        <path id="trace-d" d="M1240,900 V760 H1080 V620 H880 V540 H680" />
        <path id="trace-e" d="M0,680 H200 V620 H420 V680 H640" />
        <path id="trace-f" d="M1440,260 H1240 V320 H1040 V260 H840" />
        {/* extra bright traces */}
        <path id="trace-g" d="M280,380 V440 H440 V380 H600 V320 H760 V260 H920" />
        <path id="trace-h" d="M1160,280 V340 H1000 V400 H840 V460 H680" />
        <path id="trace-i" d="M480,560 V620 H640 V560 H800 V500 H960" />
        <path id="trace-j" d="M960,680 V740 H1120 V680 H1280 V620 H1440" />
      </g>

      {/* vias / nodes */}
      <g className="pcb-via">
        <circle cx="240" cy="280" r="3.5" /><circle cx="240" cy="280" r="1.5" className="pcb-via-inner" />
        <circle cx="480" cy="400" r="3.5" /><circle cx="480" cy="400" r="1.5" className="pcb-via-inner" />
        <circle cx="740" cy="340" r="3.5" /><circle cx="740" cy="340" r="1.5" className="pcb-via-inner" />
        <circle cx="1180" cy="620" r="3.5" /><circle cx="1180" cy="620" r="1.5" className="pcb-via-inner" />
        <circle cx="920" cy="500" r="3.5" /><circle cx="920" cy="500" r="1.5" className="pcb-via-inner" />
        <circle cx="360" cy="260" r="3.5" /><circle cx="360" cy="260" r="1.5" className="pcb-via-inner" />
        <circle cx="560" cy="180" r="3.5" /><circle cx="560" cy="180" r="1.5" className="pcb-via-inner" />
        <circle cx="1080" cy="620" r="3.5" /><circle cx="1080" cy="620" r="1.5" className="pcb-via-inner" />
        <circle cx="880" cy="540" r="3.5" /><circle cx="880" cy="540" r="1.5" className="pcb-via-inner" />
        <circle cx="460" cy="180" r="3.5" /><circle cx="460" cy="180" r="1.5" className="pcb-via-inner" />
        <circle cx="980" cy="260" r="3.5" /><circle cx="980" cy="260" r="1.5" className="pcb-via-inner" />
        <circle cx="420" cy="820" r="3.5" /><circle cx="420" cy="820" r="1.5" className="pcb-via-inner" />
        <circle cx="960" cy="660" r="3.5" /><circle cx="960" cy="660" r="1.5" className="pcb-via-inner" />
        <circle cx="200" cy="620" r="3.5" /><circle cx="200" cy="620" r="1.5" className="pcb-via-inner" />
        <circle cx="640" cy="680" r="3.5" /><circle cx="640" cy="680" r="1.5" className="pcb-via-inner" />
        <circle cx="1240" cy="320" r="3.5" /><circle cx="1240" cy="320" r="1.5" className="pcb-via-inner" />
        <circle cx="840" cy="260" r="3.5" /><circle cx="840" cy="260" r="1.5" className="pcb-via-inner" />
        {/* extra vias */}
        <circle cx="440" cy="380" r="3.5" /><circle cx="440" cy="380" r="1.5" className="pcb-via-inner" />
        <circle cx="600" cy="320" r="3.5" /><circle cx="600" cy="320" r="1.5" className="pcb-via-inner" />
        <circle cx="1000" cy="400" r="3.5" /><circle cx="1000" cy="400" r="1.5" className="pcb-via-inner" />
        <circle cx="640" cy="620" r="3.5" /><circle cx="640" cy="620" r="1.5" className="pcb-via-inner" />
        <circle cx="1120" cy="740" r="3.5" /><circle cx="1120" cy="740" r="1.5" className="pcb-via-inner" />
        <circle cx="760" cy="140" r="3.5" /><circle cx="760" cy="140" r="1.5" className="pcb-via-inner" />
      </g>

      {/* pulsing nodes */}
      <g>
        <circle className="node-pulse" cx="480" cy="400" r="3" />
        <circle className="node-pulse" cx="920" cy="500" r="3" style={{ animationDelay: "1.2s" }} />
        <circle className="node-pulse" cx="560" cy="180" r="3" style={{ animationDelay: "2.1s" }} />
        <circle className="node-pulse" cx="1080" cy="620" r="3" style={{ animationDelay: "0.6s" }} />
        <circle className="node-pulse" cx="640" cy="680" r="3" style={{ animationDelay: "1.8s" }} />
        <circle className="node-pulse" cx="840" cy="260" r="3" style={{ animationDelay: "2.6s" }} />
        <circle className="node-pulse" cx="440" cy="380" r="3" style={{ animationDelay: "0.3s" }} />
        <circle className="node-pulse" cx="600" cy="320" r="3" style={{ animationDelay: "1.5s" }} />
        <circle className="node-pulse" cx="1000" cy="400" r="3" style={{ animationDelay: "2.3s" }} />
        <circle className="node-pulse" cx="640" cy="620" r="3" style={{ animationDelay: "0.9s" }} />
      </g>

      {/* expanding rings */}
      <g>
        <circle className="node-ring" cx="480" cy="400" r="3" />
        <circle className="node-ring" cx="920" cy="500" r="3" style={{ animationDelay: "1.2s" }} />
        <circle className="node-ring" cx="1080" cy="620" r="3" style={{ animationDelay: "2.4s" }} />
        <circle className="node-ring" cx="640" cy="680" r="3" style={{ animationDelay: "3s" }} />
        <circle className="node-ring" cx="440" cy="380" r="3" style={{ animationDelay: "1.8s" }} />
        <circle className="node-ring" cx="1000" cy="400" r="3" style={{ animationDelay: "0.6s" }} />
      </g>

      {/* traveling signal pulses */}
      <g>
        <circle className="signal-dot" r="2.5" style={{ offsetPath: "path('M0,340 H240 V280 H480 V400 H740 V340 H1000')", animation: "flow-a 6s linear infinite" }} />
        <circle className="signal-dot" r="2.5" style={{ offsetPath: "path('M1440,560 H1180 V620 H920 V500 H660 V560 H380')", animation: "flow-b 7.5s linear infinite", animationDelay: "1s" }} />
        <circle className="signal-dot-blue" r="2.5" style={{ offsetPath: "path('M200,0 V140 H360 V260 H560 V180 H760')", animation: "flow-c 8s linear infinite", animationDelay: "2s" }} />
        <circle className="signal-dot" r="2.5" style={{ offsetPath: "path('M1240,900 V760 H1080 V620 H880 V540 H680')", animation: "flow-a 9s linear infinite", animationDelay: "0.5s" }} />
        <circle className="signal-dot-blue" r="2.5" style={{ offsetPath: "path('M0,680 H200 V620 H420 V680 H640')", animation: "flow-b 7s linear infinite", animationDelay: "3s" }} />
        <circle className="signal-dot" r="2.5" style={{ offsetPath: "path('M1440,260 H1240 V320 H1040 V260 H840')", animation: "flow-c 8.5s linear infinite", animationDelay: "1.5s" }} />
        {/* extra signal pulses on new traces */}
        <circle className="signal-dot-blue" r="2.5" style={{ offsetPath: "path('M280,380 V440 H440 V380 H600 V320 H760 V260 H920')", animation: "flow-a 10s linear infinite", animationDelay: "0.8s" }} />
        <circle className="signal-dot" r="2.5" style={{ offsetPath: "path('M1160,280 V340 H1000 V400 H840 V460 H680')", animation: "flow-b 11s linear infinite", animationDelay: "2.5s" }} />
        <circle className="signal-dot-blue" r="2.5" style={{ offsetPath: "path('M480,560 V620 H640 V560 H800 V500 H960')", animation: "flow-c 9s linear infinite", animationDelay: "1.2s" }} />
        <circle className="signal-dot" r="2.5" style={{ offsetPath: "path('M960,680 V740 H1120 V680 H1280 V620 H1440')", animation: "flow-a 8s linear infinite", animationDelay: "3.5s" }} />
      </g>

      {/* IC / microchip elements */}
      <g transform="translate(60,440)">
        <rect className="ic-body" x="0" y="0" width="64" height="40" rx="3" />
        <text className="ic-label" x="8" y="16">MCU-01</text>
        <text className="ic-label" x="8" y="28" style={{ fontSize: 5, opacity: 0.5 }}>ECE-X4</text>
        {Array.from({ length: 6 }).map((_, i) => (
          <g key={i}>
            <rect className="ic-pin" x={6 + i * 10} y={-4} width="3" height="4" />
            <rect className="ic-pin" x={6 + i * 10} y={40} width="3" height="4" />
          </g>
        ))}
      </g>

      <g transform="translate(1300,420)">
        <rect className="ic-body" x="0" y="0" width="56" height="36" rx="3" />
        <text className="ic-label" x="6" y="14">RF-02</text>
        <text className="ic-label" x="6" y="24" style={{ fontSize: 5, opacity: 0.5 }}>TX/RX</text>
        {Array.from({ length: 5 }).map((_, i) => (
          <g key={i}>
            <rect className="ic-pin" x={6 + i * 10} y={-4} width="3" height="4" />
            <rect className="ic-pin" x={6 + i * 10} y={36} width="3" height="4" />
          </g>
        ))}
      </g>

      <g transform="translate(180,120)">
        <rect className="ic-body" x="0" y="0" width="48" height="32" rx="3" />
        <text className="ic-label" x="6" y="14">ADC</text>
        <text className="ic-label" x="6" y="22" style={{ fontSize: 5, opacity: 0.5 }}>12-BIT</text>
        {Array.from({ length: 4 }).map((_, i) => (
          <rect key={i} className="ic-pin" x={6 + i * 10} y={-4} width="3" height="4" />
        ))}
      </g>

      <g transform="translate(1220,760)">
        <rect className="ic-body" x="0" y="0" width="52" height="34" rx="3" />
        <text className="ic-label" x="6" y="14">DSP</text>
        <text className="ic-label" x="6" y="22" style={{ fontSize: 5, opacity: 0.5 }}>FIR-64</text>
        {Array.from({ length: 5 }).map((_, i) => (
          <rect key={i} className="ic-pin" x={6 + i * 10} y={34} width="3" height="4" />
        ))}
      </g>

      {/* extra chips */}
      <g transform="translate(680,60)">
        <rect className="ic-body" x="0" y="0" width="44" height="28" rx="2" />
        <text className="ic-label" x="5" y="12">FPGA</text>
        <text className="ic-label" x="5" y="20" style={{ fontSize: 5, opacity: 0.5 }}>LUT-4K</text>
        {Array.from({ length: 4 }).map((_, i) => (
          <g key={i}>
            <rect className="ic-pin" x={5 + i * 9} y={-3} width="2.5" height="3" />
            <rect className="ic-pin" x={5 + i * 9} y={28} width="2.5" height="3" />
          </g>
        ))}
      </g>

      <g transform="translate(580,780)">
        <rect className="ic-body" x="0" y="0" width="40" height="26" rx="2" />
        <text className="ic-label" x="4" y="11">SOC</text>
        <text className="ic-label" x="4" y="19" style={{ fontSize: 5, opacity: 0.5 }}>ARM-A72</text>
        {Array.from({ length: 3 }).map((_, i) => (
          <rect key={i} className="ic-pin" x={5 + i * 10} y={26} width="2.5" height="3" />
        ))}
      </g>

      {/* wafer / semiconductor pattern */}
      <g transform="translate(1340,80)" opacity={0.3}>
        <circle cx="0" cy="0" r="40" fill="none" stroke="rgba(0,229,255,0.15)" strokeWidth="1" />
        <circle cx="0" cy="0" r="28" fill="none" stroke="rgba(0,229,255,0.1)" strokeWidth="0.5" />
        <circle cx="0" cy="0" r="16" fill="none" stroke="rgba(0,229,255,0.08)" strokeWidth="0.5" />
        {Array.from({ length: 8 }).map((_, i) => {
          const a = (i * 45 * Math.PI) / 180;
          return <line key={i} x1="0" y1="0" x2={(40 * Math.cos(a)).toFixed(1)} y2={(40 * Math.sin(a)).toFixed(1)} stroke="rgba(0,229,255,0.08)" strokeWidth="0.5" />;
        })}
      </g>
    </svg>
  );
}

/* ---- Electron flow and discrete diode symbols ---- */
function ElectronLayer() {
  const electronPaths = [
    "M80,210 H300 V270 H520",
    "M1360,690 H1140 V630 H920",
  ];

  return (
    <svg className="ece-mid" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {electronPaths.map((path, pathIndex) => (
        <g key={path}>
          <path className="electron-rail" d={path} />
          {[0, 1, 2, 3].map((electronIndex) => (
            <circle
              key={electronIndex}
              className="electron"
              r="3"
              style={{
                offsetPath: `path('${path}')`,
                animationDelay: `${electronIndex * 1.2 + pathIndex * 0.6}s`,
              }}
            />
          ))}
        </g>
      ))}

      <g className="ece-component" transform="translate(560,208)">
        <path d="M0,0 H18 M42,0 H60" />
        <path d="M18,-12 L42,0 L18,12 Z" />
        <path d="M31,-12 V12" />
        <text x="8" y="25">D1 · SIGNAL DIODE</text>
      </g>

      <g className="ece-component" transform="translate(820,685)">
        <path d="M0,0 H18 M42,0 H60" />
        <path d="M18,-12 L18,12 M42,-12 L42,12" />
        <text x="5" y="25">C2 · FILTER</text>
      </g>
    </svg>
  );
}

/* ---- Quantum-scale atoms and electromagnetic field lines ---- */
function QuantumLayer() {
  const atoms = [
    { x: 240, y: 190, scale: 1 },
    { x: 1180, y: 710, scale: 0.78 },
  ];

  return (
    <svg className="ece-mid" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {atoms.map((atom, atomIndex) => (
        <g key={atomIndex} transform={`translate(${atom.x},${atom.y}) scale(${atom.scale})`} className="quantum-atom">
          <ellipse className="orbit orbit-cyan" rx="58" ry="22" />
          <ellipse className="orbit orbit-violet" rx="58" ry="22" transform="rotate(60)" />
          <ellipse className="orbit orbit-blue" rx="58" ry="22" transform="rotate(-60)" />
          <g className="orbit-spin orbit-spin-a"><circle className="orbit-electron" cx="58" cy="0" r="3" /></g>
          <g className="orbit-spin orbit-spin-b"><circle className="orbit-electron orbit-electron-violet" cx="58" cy="0" r="2.5" /></g>
          <g className="orbit-spin orbit-spin-c"><circle className="orbit-electron orbit-electron-blue" cx="58" cy="0" r="2.5" /></g>
          <circle className="nucleus-halo" r="18" />
          <circle className="proton" cx="-6" cy="-3" r="5" />
          <circle className="proton" cx="6" cy="3" r="5" />
          <circle className="neutron" cx="0" cy="-7" r="5" />
          <circle className="neutron" cx="0" cy="7" r="5" />
          <text className="quantum-label" x="-30" y="78">NANO NODE {String(atomIndex + 1).padStart(2, "0")}</text>
        </g>
      ))}

      <g className="field-lines" transform="translate(1080,210)">
        <path d="M0,0 C70,-70 150,-70 220,0 C150,70 70,70 0,0 Z" />
        <path d="M18,0 C78,-48 142,-48 202,0 C142,48 78,48 18,0 Z" />
        <path d="M40,0 C88,-28 132,-28 180,0 C132,28 88,28 40,0 Z" />
        <circle className="field-node" cx="110" cy="0" r="4" />
        <text className="quantum-label" x="58" y="92">RF FIELD NODE</text>
      </g>
    </svg>
  );
}

/* ---- Clear motherboard architecture around the interface ---- */
function CircuitArchitectureLayer() {
  return (
    <svg className="ece-mid" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g className="circuit-architecture">
        <path className="circuit-trace" d="M0,390 H70 V330 H180" />
        <path className="circuit-trace" d="M0,510 H40 V570 H180" />
        <path className="circuit-trace" d="M1440,390 H1370 V330 H1260" />
        <path className="circuit-trace" d="M1440,510 H1400 V570 H1260" />
        <path className="circuit-trace-accent" d="M180,330 H210 M180,570 H210 M1260,330 H1230 M1260,570 H1230" />

        <g transform="translate(70,286)">
          <rect className="circuit-chip" width="110" height="96" rx="4" />
          {Array.from({ length: 6 }).map((_, index) => (
            <g key={index}>
              <rect className="circuit-pin" x={12 + index * 17} y="-10" width="5" height="10" />
              <rect className="circuit-pin" x={12 + index * 17} y="96" width="5" height="10" />
            </g>
          ))}

          <path className="circuit-chip-detail" d="M18,28 H92 M18,48 H72 M18,68 H92 M72,48 V68" />
          <text className="circuit-label" x="18" y="17">I2I CORE</text>
          <text className="circuit-label circuit-label-dim" x="18" y="86">ECE-ASIC / 01</text>
        </g>
        <g transform="translate(1260,286)">
          <rect className="circuit-chip" width="110" height="96" rx="4" />
          {Array.from({ length: 6 }).map((_, index) => (
            <g key={index}>
              <rect className="circuit-pin" x={12 + index * 17} y="-10" width="5" height="10" />
              <rect className="circuit-pin" x={12 + index * 17} y="96" width="5" height="10" />
            </g>
          ))}
          <path className="circuit-chip-detail" d="M18,28 H92 M18,48 H72 M18,68 H92 M72,28 V48" />
          <text className="circuit-label" x="18" y="17">RF LINK</text>
          <text className="circuit-label circuit-label-dim" x="18" y="86">DSP / TX-RX</text>
        </g>

        <circle className="circuit-via" cx="70" cy="390" r="5" />
        <circle className="circuit-via" cx="1370" cy="390" r="5" />
        <circle className="circuit-via" cx="180" cy="330" r="4" />
        <circle className="circuit-via" cx="1260" cy="570" r="4" />
      </g>
    </svg>
  );
}

/* ---- Central animated signal field behind the form ---- */
function CenterCircuitLayer() {
  const routes = [
    "M0,120 H180 V190 H360",
    "M900,120 H720 V190 H540",
    "M0,360 H180 V290 H360",
    "M900,360 H720 V290 H540",
  ];

  return (
    <svg className="ece-center-circuit" viewBox="0 0 900 480" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <g className="center-circuit-routes">
        {routes.map((route, index) => (
          <g key={route}>
            <path className="center-route" d={route} />
            <circle
              className="center-pulse"
              r="3"
              style={{
                offsetPath: `path('${route}')`,
                animationDelay: `${index * 0.7}s`,
              }}
            />
          </g>
        ))}
        <circle className="center-node" cx="450" cy="240" r="9" />
        <circle className="center-node-ring" cx="450" cy="240" r="28" />
        <circle className="center-node-ring" cx="450" cy="240" r="48" />
        <path className="center-route center-route-cross" d="M360,190 H450 V240 H540 M360,290 H450 V240" />
      </g>
    </svg>
  );
}

/* ---- Oscilloscope system — EXPANDED ---- */
function OscilloscopeLayer() {
  const sinePath = (w: number, amp: number, freq: number, y: number) => {
    let d = `M0,${y}`;
    const steps = 80;
    for (let i = 1; i <= steps; i++) {
      const x = (i / steps) * w;
      const yy = y + amp * Math.sin((i / steps) * freq * Math.PI * 2);
      d += ` L${x.toFixed(1)},${yy.toFixed(1)}`;
    }
    return d;
  };
  const squarePath = (w: number, amp: number, periods: number, y: number) => {
    let d = `M0,${y - amp}`;
    const seg = w / (periods * 2);
    for (let i = 0; i < periods; i++) {
      const x1 = i * seg * 2;
      const x2 = x1 + seg;
      d += ` H${x2.toFixed(1)} V${(y + amp).toFixed(1)} H${(x2 + seg).toFixed(1)} V${(y - amp).toFixed(1)}`;
    }
    d += ` H${w}`;
    return d;
  };
  const commPath = (w: number, y: number) => {
    let d = `M0,${y}`;
    const steps = 120;
    for (let i = 1; i <= steps; i++) {
      const t = i / steps;
      const x = t * w;
      const carrier = Math.sin(t * 24 * Math.PI);
      const envelope = Math.sin(t * 3 * Math.PI);
      const yy = y + 18 * carrier * envelope;
      d += ` L${x.toFixed(1)},${yy.toFixed(1)}`;
    }
    return d;
  };
  const sawtoothPath = (w: number, amp: number, periods: number, y: number) => {
    let d = `M0,${y}`;
    const seg = w / periods;
    for (let i = 0; i < periods; i++) {
      const x1 = i * seg;
      d += ` L${x1.toFixed(1)},${(y - amp).toFixed(1)} L${((i + 1) * seg).toFixed(1)},${(y + amp).toFixed(1)}`;
    }
    return d;
  };

  return (
    <svg className="ece-mid" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g className="wave-pan-slow">
        <path className="wave-line wave-sine" d={sinePath(2880, 28, 6, 470)} opacity={0.5} />
      </g>
      <g className="wave-pan">
        <path className="wave-line wave-square" d={squarePath(2880, 16, 24, 620)} opacity={0.45} />
      </g>
      <g className="wave-pan-slow">
        <path className="wave-line wave-comm" d={commPath(2880, 250)} opacity={0.5} />
      </g>
      {/* extra sawtooth wave */}
      <g className="wave-pan">
        <path className="wave-line wave-sawtooth" d={sawtoothPath(2880, 12, 20, 760)} opacity={0.3} />
      </g>

      {/* oscilloscope panel (right) */}
      <g transform="translate(1060,140)" opacity={0.42}>
        <rect x="0" y="0" width="300" height="150" fill="rgba(2,8,18,0.5)" stroke="rgba(0,229,255,0.18)" strokeWidth="1" rx="6" />
        {Array.from({ length: 7 }).map((_, i) => (
          <line key={`v${i}`} x1={i * 50} y1="0" x2={i * 50} y2="150" stroke="rgba(0,217,255,0.08)" strokeWidth="0.5" />
        ))}
        {Array.from({ length: 4 }).map((_, i) => (
          <line key={`h${i}`} x1="0" y1={i * 50} x2="300" y2={i * 50} stroke="rgba(0,217,255,0.08)" strokeWidth="0.5" />
        ))}
        <line x1="150" y1="60" x2="150" y2="90" stroke="rgba(0,229,255,0.2)" strokeWidth="0.5" />
        <line x1="140" y1="75" x2="160" y2="75" stroke="rgba(0,229,255,0.2)" strokeWidth="0.5" />
        <g className="wave-pan">
          <path className="wave-line wave-scope" d={sinePath(600, 32, 4, 75)} />
        </g>
        <text x="8" y="14" fill="rgba(0,229,255,0.35)" fontFamily="Space Grotesk" fontSize="7" letterSpacing="1">CH1 · SINE · 5V/DIV</text>
        <text x="240" y="14" fill="rgba(0,229,255,0.25)" fontFamily="Space Grotesk" fontSize="6" letterSpacing="1">100kHz</text>
        <text x="8" y="144" fill="rgba(0,229,255,0.25)" fontFamily="Space Grotesk" fontSize="6" letterSpacing="1">TRIG: AUTO</text>
      </g>

      {/* small scope (left-bottom) */}
      <g transform="translate(40,660)" opacity={0.35}>
        <rect x="0" y="0" width="220" height="110" fill="rgba(2,8,18,0.4)" stroke="rgba(0,229,255,0.15)" strokeWidth="1" rx="5" />
        {Array.from({ length: 5 }).map((_, i) => (
          <line key={i} x1={i * 55} y1="0" x2={i * 55} y2="110" stroke="rgba(0,217,255,0.07)" strokeWidth="0.5" />
        ))}
        <g className="wave-pan-slow">
          <path className="wave-line wave-square" d={squarePath(440, 14, 16, 55)} />
        </g>
        <text x="6" y="12" fill="rgba(0,229,255,0.3)" fontFamily="Space Grotesk" fontSize="6" letterSpacing="1">CH2 · SQ · CLK</text>
      </g>

      {/* extra scope (top-right small) */}
      <g transform="translate(1140,540)" opacity={0.3}>
        <rect x="0" y="0" width="180" height="90" fill="rgba(2,8,18,0.35)" stroke="rgba(0,229,255,0.12)" strokeWidth="0.8" rx="4" />
        {Array.from({ length: 4 }).map((_, i) => (
          <line key={i} x1={i * 45} y1="0" x2={i * 45} y2="90" stroke="rgba(0,217,255,0.06)" strokeWidth="0.4" />
        ))}
        <g className="wave-pan-slow">
          <path className="wave-line wave-sawtooth" d={sawtoothPath(360, 10, 12, 45)} />
        </g>
        <text x="5" y="10" fill="rgba(0,229,255,0.25)" fontFamily="Space Grotesk" fontSize="5" letterSpacing="1">CH3 · SAW · 2V</text>
      </g>
    </svg>
  );
}

/* ---- RF antenna (upper-left) ---- */
function RfLayer() {
  return (
    <svg className="ece-mid" style={{ left: "-30px", top: "4%", width: "300px", height: "300px" } as CSSProperties} viewBox="0 0 300 300" aria-hidden="true">
      <rect x="32" y="270" width="16" height="14" fill="rgba(0,217,255,0.15)" stroke="rgba(0,229,255,0.25)" strokeWidth="1" rx="2" />
      <line x1="40" y1="270" x2="40" y2="40" stroke="rgba(0,217,255,0.3)" strokeWidth="1.5" />
      <circle cx="40" cy="40" r="4" fill="rgba(0,229,255,0.6)" />
      <circle cx="40" cy="40" r="7" fill="none" stroke="rgba(0,229,255,0.25)" strokeWidth="1" />
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} className="rf-arc" d="M56,40 A56,56 0 0 1 168,40" style={{ animationDelay: `${i * 1}s` }} />
      ))}
      {[0, 1, 2, 3].map((i) => (
        <path key={`b${i}`} className="rf-arc" d="M64,40 A84,84 0 0 1 232,40" style={{ animationDelay: `${i * 1.25 + 0.5}s`, stroke: "rgba(0,140,255,0.22)" }} />
      ))}
      {[0, 1, 2].map((i) => (
        <path key={`c${i}`} className="rf-arc" d="M72,40 A112,112 0 0 1 296,40" style={{ animationDelay: `${i * 1.5 + 1}s`, stroke: "rgba(0,229,255,0.14)" }} />
      ))}
      <path d="M40,270 V290 H160" fill="none" stroke="rgba(0,217,255,0.12)" strokeWidth="1" />
      <text x="50" y="44" fill="rgba(0,229,255,0.3)" fontFamily="Space Grotesk" fontSize="7" letterSpacing="1">RF TX</text>
    </svg>
  );
}

/* ---- Satellite / communication dish (bottom-left) ---- */
function SatelliteLayer() {
  return (
    <svg className="ece-mid" style={{ left: "3%", bottom: "6%", width: "160px", height: "160px" } as CSSProperties} viewBox="0 0 160 160" aria-hidden="true">
      <g transform="translate(80,80)">
        {/* dish */}
        <path d="M-40,-20 A40,40 0 0 1 40,-20 L30,-10 A30,30 0 0 0 -30,-10 Z" fill="rgba(0,229,255,0.06)" stroke="rgba(0,229,255,0.2)" strokeWidth="1" />
        <line x1="0" y1="-10" x2="0" y2="20" stroke="rgba(0,229,255,0.15)" strokeWidth="1" />
        <circle cx="0" cy="-25" r="3" fill="rgba(0,229,255,0.4)" />
        {/* signal arcs */}
        {[0, 1, 2].map((i) => (
          <path key={i} className="rf-arc" d="M-50,-25 A50,50 0 0 1 50,-25" style={{ animationDelay: `${i * 1.5}s`, stroke: "rgba(0,229,255,0.12)" }} />
        ))}
        <text x="-20" y="40" fill="rgba(0,229,255,0.25)" fontFamily="Space Grotesk" fontSize="6" letterSpacing="1">SAT-LINK</text>
      </g>
    </svg>
  );
}

/* ---- Discrete component symbols (resistor / capacitor / transistor / connector / cell tower) ---- */
function ComponentSymbolsLayer() {
  return (
    <svg className="ece-mid" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {/* resistor — zigzag */}
      <g transform="translate(120,560)" className="comp-symbol">
        <path d="M0,0 H10 L16,-10 L24,10 L32,-10 L40,10 L48,-10 L54,0 H64" fill="none" stroke="rgba(0,229,255,0.28)" strokeWidth="1.4" strokeLinejoin="round" />
        <text x="4" y="18" fill="rgba(0,229,255,0.3)" fontFamily="Space Grotesk" fontSize="6" letterSpacing="1">220Ω</text>
      </g>

      {/* capacitor */}
      <g transform="translate(1260,180)" className="comp-symbol">
        <line x1="0" y1="-14" x2="0" y2="14" stroke="rgba(0,229,255,0.3)" strokeWidth="2" />
        <line x1="8" y1="-14" x2="8" y2="14" stroke="rgba(0,229,255,0.3)" strokeWidth="2" />
        <line x1="-16" y1="0" x2="0" y2="0" stroke="rgba(0,229,255,0.25)" strokeWidth="1.2" />
        <line x1="8" y1="0" x2="24" y2="0" stroke="rgba(0,229,255,0.25)" strokeWidth="1.2" />
        <text x="-14" y="26" fill="rgba(0,229,255,0.3)" fontFamily="Space Grotesk" fontSize="6" letterSpacing="1">10µF</text>
      </g>

      {/* inductor coil */}
      <g transform="translate(340,760)" className="comp-symbol">
        {Array.from({ length: 4 }).map((_, i) => (
          <path key={i} d={`M${i * 14},0 a7,7 0 1 1 14,0`} fill="none" stroke="rgba(0,140,255,0.28)" strokeWidth="1.3" />
        ))}
        <line x1="-14" y1="0" x2="0" y2="0" stroke="rgba(0,140,255,0.25)" strokeWidth="1.2" />
        <line x1="56" y1="0" x2="70" y2="0" stroke="rgba(0,140,255,0.25)" strokeWidth="1.2" />
        <text x="0" y="22" fill="rgba(0,140,255,0.3)" fontFamily="Space Grotesk" fontSize="6" letterSpacing="1">L1</text>
      </g>

      {/* transistor */}
      <g transform="translate(1120,700)" className="comp-symbol">
        <circle cx="0" cy="0" r="16" fill="none" stroke="rgba(0,229,255,0.22)" strokeWidth="1.2" />
        <line x1="-6" y1="-9" x2="-6" y2="9" stroke="rgba(0,229,255,0.3)" strokeWidth="1.4" />
        <line x1="-6" y1="-4" x2="10" y2="-14" stroke="rgba(0,229,255,0.3)" strokeWidth="1.2" />
        <line x1="-6" y1="4" x2="10" y2="14" stroke="rgba(0,229,255,0.3)" strokeWidth="1.2" />
        <line x1="-14" y1="0" x2="-6" y2="0" stroke="rgba(0,229,255,0.3)" strokeWidth="1.2" />
        <text x="-10" y="30" fill="rgba(0,229,255,0.28)" fontFamily="Space Grotesk" fontSize="6" letterSpacing="1">Q1 · NPN</text>
      </g>

      {/* header / connector pins */}
      <g transform="translate(760,820)" className="comp-symbol">
        <rect x="0" y="0" width="60" height="12" fill="rgba(0,229,255,0.05)" stroke="rgba(0,229,255,0.2)" strokeWidth="1" rx="1.5" />
        {Array.from({ length: 6 }).map((_, i) => (
          <circle key={i} cx={6 + i * 10} cy="6" r="1.6" fill="rgba(0,229,255,0.35)" />
        ))}
        <text x="0" y="24" fill="rgba(0,229,255,0.28)" fontFamily="Space Grotesk" fontSize="6" letterSpacing="1">J1 · HEADER</text>
      </g>

      {/* cell / comm tower with signal waves */}
      <g transform="translate(1360,640)" opacity={0.55}>
        <line x1="0" y1="0" x2="0" y2="60" stroke="rgba(0,229,255,0.25)" strokeWidth="1.4" />
        <path d="M-14,60 L0,0 L14,60" fill="none" stroke="rgba(0,229,255,0.25)" strokeWidth="1.2" />
        <line x1="-9" y1="36" x2="9" y2="36" stroke="rgba(0,229,255,0.2)" strokeWidth="1" />
        <line x1="-5" y1="18" x2="5" y2="18" stroke="rgba(0,229,255,0.2)" strokeWidth="1" />
        {[0, 1, 2].map((i) => (
          <path key={i} className="rf-arc" d={`M${-10 - i * 9},-2 A${10 + i * 9},${10 + i * 9} 0 0 1 ${10 + i * 9},-2`} style={{ animationDelay: `${i * 1.3}s`, stroke: "rgba(0,229,255,0.18)" }} />
        ))}
        <text x="-16" y="76" fill="rgba(0,229,255,0.28)" fontFamily="Space Grotesk" fontSize="6" letterSpacing="1">BASE STATION</text>
      </g>

      {/* wifi signal glyph */}
      <g transform="translate(220,240)" opacity={0.5}>
        <circle cx="0" cy="0" r="2" fill="rgba(0,229,255,0.4)" />
        {[8, 16, 24].map((r, i) => (
          <path key={i} d={`M${-r},0 A${r},${r} 0 0 1 ${r},0`} fill="none" stroke="rgba(0,229,255,0.22)" strokeWidth="1.1" style={{ transform: "rotate(180deg)" }} />
        ))}
        <text x="-14" y="34" fill="rgba(0,229,255,0.28)" fontFamily="Space Grotesk" fontSize="6" letterSpacing="1">WLAN</text>
      </g>

      {/* bluetooth-style glyph */}
      <g transform="translate(1040,120)" opacity={0.5}>
        <path d="M0,-14 L8,-7 L0,0 L8,7 L0,14 L0,-14 M0,0 L-8,-7 M0,0 L-8,7" fill="none" stroke="rgba(0,140,255,0.3)" strokeWidth="1.3" strokeLinejoin="round" />
        <text x="-10" y="26" fill="rgba(0,140,255,0.28)" fontFamily="Space Grotesk" fontSize="6" letterSpacing="1">BLE</text>
      </g>

      {/* extra chip: power regulator */}
      <g transform="translate(900,540)">
        <rect className="ic-body" x="0" y="0" width="46" height="30" rx="2" />
        <text className="ic-label" x="5" y="13">PMIC</text>
        <text className="ic-label" x="5" y="22" style={{ fontSize: 5, opacity: 0.5 }}>3V3/5V</text>
        {Array.from({ length: 4 }).map((_, i) => (
          <rect key={i} className="ic-pin" x={5 + i * 10} y={30} width="2.5" height="4" />
        ))}
      </g>

      {/* extra chip: sensor */}
      <g transform="translate(260,660)">
        <rect className="ic-body" x="0" y="0" width="38" height="26" rx="2" />
        <text className="ic-label" x="4" y="12">IMU</text>
        <text className="ic-label" x="4" y="20" style={{ fontSize: 5, opacity: 0.5 }}>6-AXIS</text>
        {Array.from({ length: 3 }).map((_, i) => (
          <rect key={i} className="ic-pin" x={5 + i * 10} y={-4} width="2.5" height="4" />
        ))}
      </g>
    </svg>
  );
}

/* ---- Central electronic core (behind form) ---- */
function CoreLayer() {
  return (
    <svg className="ece-core" viewBox="0 0 600 600" aria-hidden="true">
      <g transform="translate(300,300)">
        <circle className="core-ring" cx="0" cy="0" r="280" />
        <circle className="core-ring" cx="0" cy="0" r="230" />
        <circle className="core-ring core-ring-dashed" cx="0" cy="0" r="190" />
        <circle className="core-ring" cx="0" cy="0" r="150" />
        <circle className="core-ring core-ring-dashed" cx="0" cy="0" r="110" />
        <circle className="core-ring" cx="0" cy="0" r="70" />

        <g className="core-rotate">
          {[0, 60, 120, 180, 240, 300].map((a) => {
            const rad = (a * Math.PI) / 180;
            return <circle key={a} className="core-marker" cx={(230 * Math.cos(rad)).toFixed(1)} cy={(230 * Math.sin(rad)).toFixed(1)} r="3" />;
          })}
        </g>
        <g className="core-rotate-rev">
          {[30, 150, 270].map((a) => {
            const rad = (a * Math.PI) / 180;
            return <circle key={a} className="core-marker" cx={(150 * Math.cos(rad)).toFixed(1)} cy={(150 * Math.sin(rad)).toFixed(1)} r="2.5" style={{ opacity: 0.7 }} />;
          })}
        </g>

        {[0, 45, 90, 135].map((a) => {
          const rad = (a * Math.PI) / 180;
          return (
            <line key={a} x1={(70 * Math.cos(rad)).toFixed(1)} y1={(70 * Math.sin(rad)).toFixed(1)} x2={(280 * Math.cos(rad)).toFixed(1)} y2={(280 * Math.sin(rad)).toFixed(1)} stroke="rgba(0,217,255,0.08)" strokeWidth="1" />
          );
        })}

        <path d="M-280,0 H-70" className="pcb-trace pcb-trace-bright" />
        <path d="M280,0 H70" className="pcb-trace pcb-trace-bright" />
        <path d="M0,-280 V-70" className="pcb-trace pcb-trace-bright" />
        <path d="M0,280 V70" className="pcb-trace pcb-trace-bright" />

        <circle className="node-pulse" cx="0" cy="0" r="4" />
        <circle className="node-pulse" cx="150" cy="0" r="2.5" style={{ animationDelay: "1s" }} />
        <circle className="node-pulse" cx="-150" cy="0" r="2.5" style={{ animationDelay: "2s" }} />
      </g>
    </svg>
  );
}

/* ---- Radar (bottom-right) ---- */
function RadarLayer() {
  return (
    <svg className="ece-radar" style={{ right: "24px", bottom: "24px", width: "170px", height: "170px" } as CSSProperties} viewBox="0 0 170 170" aria-hidden="true">
      <g transform="translate(85,85)">
        {[20, 38, 56, 74].map((r) => (
          <circle key={r} className="radar-ring" cx="0" cy="0" r={r} />
        ))}
        {[0, 45, 90, 135].map((a) => {
          const rad = (a * Math.PI) / 180;
          return <line key={a} className="radar-spoke" x1="0" y1="0" x2={(74 * Math.cos(rad)).toFixed(1)} y2={(74 * Math.sin(rad)).toFixed(1)} />;
        })}
        <g className="radar-sweep">
          <line x1="0" y1="0" x2="74" y2="0" stroke="rgba(0,229,255,0.5)" strokeWidth="1.5" />
          <path d="M0,0 L74,0 A74,74 0 0 1 52.3,52.3 Z" fill="rgba(0,229,255,0.06)" />
        </g>
        <circle className="radar-blip" cx="32" cy="-18" r="2" />
        <circle className="radar-blip" cx="-46" cy="28" r="2" style={{ animationDelay: "2s" }} />
        <circle className="radar-blip" cx="18" cy="50" r="2" style={{ animationDelay: "4s" }} />
      </g>
    </svg>
  );
}

/* ---- Digital data + technical micro-labels — EXPANDED ---- */
function DataLayer() {
  const blocks = [
    { top: "10%", left: "5%", delay: "0s" },
    { top: "66%", left: "7%", delay: "4s" },
    { top: "16%", right: "6%", delay: "2s" },
    { top: "72%", right: "10%", delay: "6s" },
    { top: "40%", left: "3%", delay: "3s" },
    { top: "50%", right: "4%", delay: "5s" },
  ];
  const lines = ["01001001 1011\n", "10110110 0100\n", "11001010 0111\n", "00110101 1100\n", "10011100 0010\n", "01110010 1111\n"];

  const labels = [
    { text: "ECE", top: "6%", left: "48%" },
    { text: "SYSTEM ONLINE", top: "92%", left: "44%" },
    { text: "TX", top: "8%", left: "12%" },
    { text: "RX", top: "88%", right: "14%" },
    { text: "RF", top: "7%", left: "82%" },
    { text: "CLK", top: "90%", left: "8%" },
    { text: "DATA", top: "14%", right: "8%" },
    { text: "DIGITAL", top: "86%", left: "40%" },
    { text: "ANALOG", top: "12%", left: "38%" },
    { text: "SYNC", top: "84%", right: "40%" },
    { text: "01", top: "20%", left: "20%" },
    { text: "02", top: "78%", right: "22%" },
    { text: "03", top: "30%", right: "30%" },
    { text: "VCC", top: "18%", right: "18%" },
    { text: "GND", top: "80%", left: "28%" },
    { text: "f0", top: "24%", left: "8%" },
    { text: "GHz", top: "76%", right: "8%" },
    { text: "NODE 01", top: "36%", left: "12%" },
    { text: "DATA TX", top: "60%", right: "12%" },
    { text: "VLSI", top: "44%", left: "46%" },
  ];

  return (
    <>
      {blocks.map((b, i) => (
        <div key={i} className="ece-data" style={{ top: b.top, left: b.left, right: b.right, animationDelay: b.delay } as CSSProperties}>
          {lines.join("")}
        </div>
      ))}
      {labels.map((l, i) => (
        <span key={i} className="tech-label" style={{ top: l.top, left: l.left, right: l.right } as CSSProperties}>
          {l.text}
        </span>
      ))}
    </>
  );
}

/* ============================================================
   EXPORTED STATIC ECE BACKGROUND
   ============================================================ */
export default function EceBackground() {
  return (
    <>
      <div className="ece-radial-glow" />

      {/* Layer 1 — static engineering grid */}
      <div className="ece-parallax-layer">
        <div className="ece-grid" />
        <div className="ece-grid-fine" />
      </div>

      {/* Layer 2 — static PCB, quantum, and RF system */}
      <div className="ece-parallax-layer">
        <PcbLayer />
        <ElectronLayer />
        <QuantumLayer />
        <CircuitArchitectureLayer />
        <OscilloscopeLayer />
        <RfLayer />
        <SatelliteLayer />
        <ComponentSymbolsLayer />
        <DataLayer />
      </div>

      {/* Layer 3 — static electronic core */}
      <div className="ece-parallax-layer">
        <CoreLayer />
        <CenterCircuitLayer />
        <RadarLayer />
      </div>

      <div className="ece-scanlines" />
      <div className="ece-scan-sweep" />
    </>
  );
}
