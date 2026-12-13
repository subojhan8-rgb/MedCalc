import {
  HeartPulse,
  Activity,
  Stethoscope,
  Brain,
  Microscope,
  Scale,
  ShieldPlus,
  TestTubeDiagonal,
  Scissors,
  Baby,
  HeartHandshake,
  VenetianMask,
  Bone,
  Droplet,
  FlaskConical,
  Pill,
  Wind,
} from "lucide-react";
const symbols = [
  HeartPulse,
  Wind,
  Activity,
  Pill,
  TestTubeDiagonal,
  Droplet,
  Scale,
  Brain,
  Microscope,
  TestTubeDiagonal,
  VenetianMask,
  Scissors,
  Bone,
  HeartHandshake,
  ShieldPlus,
  Baby,
];
function Organ({ d }: { d: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      width="30"
      height="30"
      strokeWidth="1.85"
      fill="none"
      stroke="currentColor"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path d={d} />
    </svg>
  );
}
function Lungs() {
  return (
    <Organ d="M14 4v9l-6 6m10-15v9l6 6M11 11Q10 7 6 13 3 18 2 24q0 5 5 3l5-2q2-1 2-4v-4m7-6q1-4 5 2 3 5 4 11 0 5-5 3l-5-2q-2-1-2-4v-4M7 16l3 1v4m15-5-3 1v4" />
  );
}
function Kidneys() {
  return (
    <Organ d="M13 13C17 3 5 4 3 12s2 14 6 12c3-1 1-4 2-6m8-5C15 3 27 4 29 12s-2 14-6 12c-3-1-1-4-2-6M9 13c0 3 5 1 5 6v9m9-15c0 3-5 1-5 6v9" />
  );
}
export function SymbolBox({ s, id }: { s: number; id?: string }) {
  const Icon =
    id === "gcs"
      ? Brain
      : id === "wells-le"
        ? Stethoscope
        : id === "blodgas"
          ? FlaskConical
          : s === 1
            ? Lungs
            : s === 4
              ? Kidneys
              : symbols[s];
  return (
    <span
      className={"symbol hue" + (id === "gcs" ? 7 : id === "wells-le" ? 5 : s)}
    >
      <Icon aria-hidden size={27} strokeWidth={1.85} />
    </span>
  );
}
export function Art() {
  return (
    <svg
      className="art"
      viewBox="0 0 1440 340"
      preserveAspectRatio="none"
      aria-hidden
    >
      <defs>
        <linearGradient id="wash">
          <stop stopColor="#0cb7ae" />
          <stop offset=".34" stopColor="#42c4c0" stopOpacity="0" />
          <stop offset=".65" stopColor="#5aa8ff" stopOpacity="0" />
          <stop offset="1" stopColor="#549ae8" />
        </linearGradient>
        <pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="4" r="1.25" fill="url(#wash)" />
        </pattern>
      </defs>
      <path
        fill="url(#dots)"
        opacity=".35"
        d="M0 0h298v150H0zM1160 170h280v170h-280z"
      />
      <g fill="none" stroke="url(#wash)" strokeWidth="1.2" opacity=".34">
        {Array.from({ length: 32 }, (_, i) => (
          <path
            key={i}
            d={`M-12 ${110 + i * 6} C160 ${350 + i * 2}, 221 ${107 + i * 6}, 429 ${292 + i * 3} S835 370, 1020 ${270 + i * 5} S1315 ${370 - i * 7}, 1450 ${147 + i * 5}`}
          />
        ))}
      </g>
      <g stroke="#10aaa6" opacity=".38" strokeWidth="2" fill="none">
        <path
          d="M-5 164h81l14-17 16 32 21-90 22 120 18-61 13 16h67l13-10h98"
          strokeLinejoin="round"
        />
        <circle cx="248" cy="164" r="4" fill="#10aaa6" />
      </g>
      <g stroke="#559cdf" strokeWidth="2" opacity=".4" fill="none">
        <path d="m1222 116 38-23 39 22v45l-39 22-38-22zm77-1 40-23 38 22v46l-39 22-39-22m40-68V48l40-23m-40 23-38-23m-79 135-39 22m77 0v42m117-110 43-24" />
        {[
          [1222, 116],
          [1260, 93],
          [1299, 160],
          [1339, 92],
          [1377, 160],
          [1183, 182],
          [1339, 48],
          [1260, 224],
        ].map(([x, y]) => (
          <circle
            key={x + ":" + y}
            cx={x}
            cy={y}
            r={x === 1299 ? 8 : 5}
            fill="#629fe3"
          />
        ))}
      </g>
      {[
        [277, 78],
        [296, 218],
        [50, 246],
        [1100, 70],
        [1140, 266],
        [1404, 201],
      ].map(([x, y]) => (
        <path
          key={x}
          d={`M${x - 7} ${y}h14m-7-7v14`}
          stroke={x > 700 ? "#4598da" : "#00aba5"}
          strokeWidth="4"
          opacity=".32"
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
}
