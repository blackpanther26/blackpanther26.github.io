import { useState } from "react";
import Image from "next/image";

function makeSurface(phase) {
  const values = Array.from({ length: 23 }, (_, index) => (index - 11) / 3);
  const detail = Array.from({ length: 69 }, (_, index) => (index - 34) / 9.25);

  function project(x, y) {
    const radius = Math.hypot(x, y);
    const z = Math.cos(1.9 * radius - phase) * Math.exp(-0.115 * radius ** 2);
    return [280 + (x - y) * 25.8, 164 + (x + y) * 11.8 - z * 73];
  }

  return [false, true].flatMap((transpose) =>
    values.map((fixed) =>
      detail.map((step) => project(...(transpose ? [step, fixed] : [fixed, step]))
        .map((value) => value.toFixed(1)).join(",")).join(" "),
    ),
  );
}

export function SurfaceFigure() {
  const [phase, setPhase] = useState(0.45);
  return (
    <figure className="surface-figure">
      <div className="figure-top mono">
        <span><span className="figure-marker" aria-hidden="true" /> Damped radial wave</span>
        <span>ℝ² → ℝ</span>
      </div>
      <svg viewBox="0 0 560 308" role="img" aria-label="A wireframe wave rippling outward from the center of a two-dimensional surface">
        <ellipse cx="280" cy="168" rx="205" ry="104" className="surface-orbit" />
        <path d="M36 168H524M280 40V280" className="surface-axis" />
        <g className="surface-lines">
          {makeSurface(phase).map((points, index) => <polyline key={index} points={points} />)}
        </g>
        <path d="M107 263l29-14m-29 14 27 15m-27-15v-27" className="surface-key" />
        <g className="axis-label"><text x="139" y="251">y</text><text x="138" y="286">x</text><text x="104" y="231">z</text></g>
      </svg>
      <figcaption className="figure-bottom">
        <span className="formula">z = e<sup>−0.115r²</sup> cos(1.9r − φ)</span>
        <label className="phase-control mono">Phase
          <input type="range" min="0" max="6.28" step="0.01" value={phase} onChange={(event) => setPhase(Number(event.target.value))} />
        </label>
      </figcaption>
    </figure>
  );
}

const points = [[34,55],[69,79],[82,33],[106,117],[41,137],[100,65],[143,76],[147,116],[164,96],[175,131],[190,71],[208,108],[223,45],[254,57],[230,85],[267,93],[243,116],[82,151],[125,156],[200,151],[275,142],[53,100],[130,52],[224,135],[273,36]];
const middle = [151, 91];

function Vectors({ query = middle }) {
  const neighbors = [...points].sort((a, b) =>
    Math.hypot(a[0] - query[0], a[1] - query[1]) - Math.hypot(b[0] - query[0], b[1] - query[1]),
  ).slice(0, 3);
  const radius = Math.hypot(neighbors[2][0] - query[0], neighbors[2][1] - query[1]);
  return <>
    <path d="M25 150H275M25 150V30M25 120H275M25 90H275M25 60H275M75 30V150M125 30V150M175 30V150M225 30V150" className="diagram-grid" />
    <circle cx={query[0]} cy={query[1]} r={radius + 8} className="diagram-outline" strokeDasharray="3 4" />
    {neighbors.map(([x, y]) => <path key={x} d={`M${query.join(" ")}L${x} ${y}`} className="diagram-edge" />)}
    {points.map(([x, y]) => <circle key={x} cx={x} cy={y} r={neighbors.some(([neighborX]) => neighborX === x) ? 4.5 : 2.8} className={neighbors.some(([neighborX]) => neighborX === x) ? "diagram-strong" : "diagram-point"} />)}
    <circle cx={query[0]} cy={query[1]} r="7" className="diagram-query" />
    <path d={`M${query[0] - 3} ${query[1]}h6m-3-3v6`} className="diagram-inverse" />
  </>;
}

function Mail() {
  return <>
    <rect x="37" y="30" width="226" height="118" rx="7" className="diagram-outline" />
    <path d="M37 52h226M95 52v96M169 52v96" className="diagram-edge" />
    {[50,58,66].map((x) => <circle key={x} cx={x} cy="41" r="2" className="diagram-point" />)}
    {[66,79,92,105].map((y) => <path key={y} d={`M49 ${y}h32m25 0h49`} className="diagram-edge" />)}
    <rect x="101" y="73" width="61" height="12" rx="2" className="diagram-pale" />
    <path d="M181 67h54m-54 11h43m-43 12h57" className="diagram-edge" />
    <rect x="181" y="104" width="70" height="31" rx="4" className="diagram-pale" />
    <path d="M195 114v11m-5.5-5.5h11m6-3h34m-34 6h23" className="diagram-edge" />
  </>;
}

function Library() {
  return <>
    <path d="M99 59h30v29h25m-55 30h30V88m53 0h22m-97-37-8 8 8 8m0 43-8 8 8 8" className="diagram-edge" />
    <g className="diagram-label">
      <rect x="31" y="39" width="68" height="39" rx="4" className="diagram-outline" /><text x="65" y="62">Borrower</text>
      <rect x="31" y="98" width="68" height="39" rx="4" className="diagram-outline" /><text x="65" y="121">Admin</text>
      <rect x="145" y="69" width="58" height="38" rx="4" className="diagram-pale" /><text x="174" y="92">Requests</text>
      <path d="M204 88h18" className="diagram-edge" />
      <path d="M222 75v28c0 10 54 10 54 0V75" className="diagram-outline" />
      <ellipse cx="249" cy="75" rx="27" ry="8" className="diagram-outline" /><text x="249" y="98">SQL</text>
    </g>
  </>;
}

const attention = [
  [6, 2, 1, 1], [2, 5, 2, 1], [1, 2, 5, 2], [2, 1, 3, 4],
];

function Attention({ active = 1 }) {
  return <>
    <text x="154" y="23" className="diagram-label">Key positions</text>
    <text x="81" y="91" className="diagram-label" transform="rotate(-90 81 91)">Query positions</text>
    {attention.map((weights, row) => weights.map((weight, col) =>
      <rect key={`${row}-${col}`} x={99 + col * 28} y={34 + row * 28} height="24" width="24" rx="2" className="diagram-strong" opacity={(row === active ? 1 : 0.61) * (0.085 + weight / 7)} />,
    ))}
    <path d={`M216 ${46 + active * 28}h26m-26 0 5-4m-5 4 5 4`} className="diagram-edge" />
  </>;
}

export function TokenMark() {
  return <svg viewBox="0 0 310 180" aria-hidden="true">
    <path d="M106 45Q158 45 170 67M106 90h63m-63 45q52 0 64-22m43-23h58" className="diagram-edge" strokeDasharray="3 5" />
    {Array.from({ length: 16 }, (_, i) => <rect key={i} x={36 + (i % 4) * 18} y={54 + Math.floor(i / 4) * 18} width="13" height="13" rx="2" className={i % 3 === 0 ? "diagram-strong" : "diagram-pale"} />)}
    {[0,1,2,3,4,5].map((i) => <rect key={i} x={169 + (i % 2) * 19} y={63 + Math.floor(i / 2) * 19} width="13" height="13" rx="2" className={i % 2 === 0 ? "diagram-strong" : "diagram-pale"} />)}
    {[0,1,2].map((i) => <rect key={i} x="268" y={63 + i * 19} width="13" height="13" rx="2" className="diagram-strong" />)}
  </svg>;
}

const illustrations = { vectors: Vectors, mail: Mail, library: Library, attention: Attention };
const labels = {
  vectors: "A query point and its three nearest vectors",
  mail: "An illustrative layout of the inbox, thread list, and message editor",
  library: "Borrower and administrator workflows share a relational database",
  attention: "An illustrative attention weight matrix",
};

export function ProjectArt({ type, image }) {
  if (image) return <div className="project-art"><Image className="project-art-image" src={image.src} alt={image.alt} width={image.width} height={image.height} /></div>;
  const Art = illustrations[type];
  return <div className={`project-art art-${type}`}>{type === "tokens" ? <TokenMark /> : Art &&
    <svg viewBox="0 0 300 180" role="img" aria-label={labels[type]}><Art /></svg>}
  </div>;
}

export function ProjectDemo({ type }) {
  const [query, setQuery] = useState(middle);
  const [active, setActive] = useState(1);
  if (type !== "vectors" && type !== "attention") return null;

  const isVector = type === "vectors";
  return <figure className="demo-panel">
    <div className="demo-toolbar">
      <h2>{isVector ? "Explore nearest neighbors" : "Read an attention row"}</h2>
      <span className="mono">Synthetic example</span>
    </div>
    <svg viewBox="0 0 300 180" role="img" aria-label={labels[type]}>
      {isVector ? <Vectors query={query} /> : <Attention active={active} />}
    </svg>
    <div className="demo-controls">
      {isVector ? <>
        <label>Query x <input type="range" min="30" max="270" value={query[0]} onChange={(event) => setQuery([Number(event.target.value), query[1]])} /></label>
        <label>Query y <input type="range" min="35" max="145" value={query[1]} onChange={(event) => setQuery([query[0], Number(event.target.value)])} /></label>
      </> : <label>Query position <select value={active} onChange={(event) => setActive(Number(event.target.value))}>
        {attention.map((_, index) => <option value={index} key={index}>{index + 1}</option>)}
      </select></label>}
    </div>
    <figcaption>{isVector ? "Move the query along either axis. The lines connect it to the three closest points by Euclidean distance." : `The highlighted query assigns ${attention[active].map((weight) => `${weight * 10}%`).join(", ")} across the four key positions. Darker cells carry greater weight.`}</figcaption>
  </figure>;
}

const stages = [
  { label: "Patch tokens", count: 16, note: "The image is split into patches. Each patch starts with its own token." },
  { label: "Prune & fuse", count: 9, note: "Eight high-attention patch tokens stay separate. One fused token represents the other eight." },
  { label: "Merge similar", count: 6, note: "Three similar pairs become shared representations, leaving six visual tokens." },
];

export function TokenDemo() {
  const [active, setActive] = useState(0);
  const stage = stages[active];
  return <figure className="demo-panel token-demo">
    <div className="demo-toolbar"><h2>From patches to fewer tokens</h2><span className="mono">Synthetic example</span></div>
    <fieldset className="segments">
      <legend className="sr-only">Pipeline stage</legend>
      {stages.map(({ label }, index) => <label key={label}>
        <input type="radio" name="pipeline" checked={index === active} onChange={() => setActive(index)} />
        <span>{label}</span>
      </label>)}
    </fieldset>
    <div className="token-demo-body">
      <div className="token-tiles" aria-hidden="true">
        {Array.from({ length: 16 }, (_, index) => <span key={index} className={index < stage.count ? `token-cell ${active > 0 && index === stage.count - 1 ? "fused" : ""}` : "token-cell empty"} />)}
      </div>
      <div aria-live="polite" className="token-readout"><strong>{stage.count} visual tokens</strong><p>{stage.note}</p></div>
    </div>
    <figcaption>The diagram tracks visual tokens only. Special tokens such as the class token stay outside this count.</figcaption>
  </figure>;
}
