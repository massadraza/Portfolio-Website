const LIVE_EDGES = [
  "M60,110 L180,60",
  "M60,110 L180,110",
  "M180,60 L320,50",
  "M180,110 L320,110",
  "M320,50 L460,80",
  "M320,110 L460,80",
  "M460,80 L600,60",
  "M460,80 L600,110",
  "M600,60 L700,90",
  "M600,110 L700,90",
];

const IDLE_EDGES = ["M60,110 L180,160", "M180,160 L320,160", "M320,160 L460,140", "M460,140 L600,160", "M600,160 L700,90"];

interface NodeSpec {
  x: number;
  y: number;
  live: boolean;
}

const NODES: NodeSpec[] = [
  { x: 60, y: 110, live: true },
  { x: 180, y: 60, live: true },
  { x: 180, y: 110, live: true },
  { x: 180, y: 160, live: false },
  { x: 320, y: 50, live: true },
  { x: 320, y: 110, live: true },
  { x: 320, y: 160, live: false },
  { x: 460, y: 80, live: true },
  { x: 460, y: 140, live: false },
  { x: 600, y: 60, live: true },
  { x: 600, y: 110, live: true },
  { x: 600, y: 160, live: false },
  { x: 700, y: 90, live: true },
];

export default function DagHero() {
  return (
    <div className="dag-hero">
      <svg viewBox="0 0 760 220" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Animated diagram of the 19-node LangGraph pipeline">
        {IDLE_EDGES.map((d) => (
          <path key={d} className="dag-edge" d={d} />
        ))}
        {LIVE_EDGES.map((d) => (
          <path key={d} className="dag-edge live" d={d} />
        ))}
        {NODES.map((n, i) => (
          <g key={i} className={n.live ? "dag-node live" : "dag-node"}>
            <rect x={n.x - 20} y={n.y - 16} width="40" height="32" rx="4" />
            {n.live && <circle className="core" cx={n.x} cy={n.y} r="3" />}
          </g>
        ))}
        <text className="dag-label" x="60" y="146" textAnchor="middle">
          INGEST
        </text>
        <text className="dag-label" x="180" y="196" textAnchor="middle">
          RETRIEVE
        </text>
        <text className="dag-label" x="320" y="14" textAnchor="middle">
          10 LLM AGENTS
        </text>
        <text className="dag-label" x="460" y="214" textAnchor="middle">
          FAULT-CHECK
        </text>
        <text className="dag-label" x="600" y="14" textAnchor="middle">
          QUALITY GATES
        </text>
        <text className="dag-label" x="700" y="126" textAnchor="middle">
          SHIP
        </text>
      </svg>
      <div className="status-line">
        <span className="status-dot" />
        pipeline status — nominal — 19 nodes active
      </div>
    </div>
  );
}
