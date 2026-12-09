import { ANIMALS } from "@/components/ForestAnimals";

const TRUNK = "#795548";
const WOOD = "#8A5A38";
const WOOD_LIGHT = "#B98A63";
const STONE = "#B3A08F";
const FAR_HILL = "#B9E8B4";
const NEAR_HILL = "#7BC4A4";
const MID = "#43A66F";
const LIGHT = "#5BBD83";
const DEEP = "#2F7C50";

// extraAt = [dx, dy, scale] — the small scenery prop is shrunk and moved aside
// so the animal stays the hero of the thumbnail.
const PRESETS = [
  { trees: [[16, 34], [84, 32]], extra: "mushrooms", extraAt: [-24, 1, 0.7], sun: [78, 20], animal: "fox" },
  { trees: [[18, 40], [82, 38]], extra: "flowers", extraAt: [24, 1, 0.62], sun: [70, 24], animal: "rabbit" },
  { trees: [[20, 32], [80, 44]], extra: "pond", extraAt: [25, 0, 0.55], sun: [84, 18], animal: "deer" },
  { trees: [[16, 38], [86, 34]], extra: "bush", extraAt: [-26, 1, 0.62], sun: [64, 22], animal: "owl" },
  { trees: [[18, 42], [80, 30]], extra: "butterfly", extraAt: [16, -14, 0.85], sun: [62, 24], animal: "squirrel" },
  { trees: [[14, 32], [86, 36]], extra: "rock", extraAt: [24, 1, 0.55], sun: [88, 22], animal: "bear" },
  { trees: [[18, 40], [82, 42]], extra: "log", extraAt: [-26, 2, 0.5], sun: [68, 20], animal: "hedgehog" },
  { trees: [[16, 38], [84, 34]], extra: "stump", extraAt: [26, 1, 0.6], sun: [80, 24], animal: "mouse" },
  { trees: [[14, 34], [86, 40]], extra: "flowers", extraAt: [28, 1, 0.6], sun: [60, 20], animal: "snail" },
  { trees: [[18, 36], [82, 34]], extra: "fern", extraAt: [-25, 2, 0.65], sun: [74, 22], animal: "frog" },
];

function Tree({ x, height, tone }) {
  const base = 86;
  const half = height * 0.4;
  return (
    <g>
      <rect
        x={x - 1.8}
        y={base - height * 0.26}
        width="3.6"
        height={height * 0.28}
        rx="1.4"
        fill={TRUNK}
      />
      <path
        d={`M${x} ${base - height} L${x + half} ${base - height * 0.5} L${x - half} ${base - height * 0.5} Z`}
        fill={tone}
      />
      <path
        d={`M${x} ${base - height * 0.72} L${x + half + 3} ${base - height * 0.08} L${x - half - 3} ${base - height * 0.08} Z`}
        fill={tone === MID ? LIGHT : tone}
      />
    </g>
  );
}

function Mushrooms() {
  return (
    <g>
      {[[34, 90], [44, 93]].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <rect x={x - 1.5} y={y - 5} width="3" height="6" rx="1.3" fill="#FFF6DC" />
          <path d={`M${x - 5.5} ${y - 5} a5.5 5 0 0 1 11 0 Z`} fill="#E4776B" />
          <circle cx={x - 2} cy={y - 7.5} r="1" fill="#FFF6DC" />
          <circle cx={x + 2.2} cy={y - 8.5} r="0.8" fill="#FFF6DC" />
        </g>
      ))}
    </g>
  );
}

function Flowers() {
  return (
    <g>
      {[[30, 91], [40, 94], [52, 90], [62, 94]].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <rect x={x - 0.6} y={y - 6} width="1.2" height="7" fill={DEEP} opacity="0.55" />
          <circle cx={x} cy={y - 7} r="2.6" fill="#FFD66B" />
          <circle cx={x} cy={y - 7} r="1" fill="#FFF6DC" />
        </g>
      ))}
    </g>
  );
}

function Pond() {
  return (
    <g>
      <ellipse cx="52" cy="90" rx="24" ry="8" fill="#A8D8E8" />
      <ellipse cx="52" cy="89" rx="17" ry="5" fill="#C6E8F3" />
      <ellipse cx="46" cy="88" rx="6" ry="1.6" fill="#FFFFFF" opacity="0.7" />
    </g>
  );
}

function Bush() {
  return (
    <g>
      <ellipse cx="42" cy="88" rx="12" ry="8" fill={MID} />
      <ellipse cx="55" cy="90" rx="9" ry="6.5" fill={LIGHT} />
      <circle cx="40" cy="85" r="1.6" fill="#E4776B" />
      <circle cx="52" cy="87" r="1.4" fill="#E4776B" />
    </g>
  );
}

function Butterfly() {
  return (
    <g transform="translate(64 34)">
      <ellipse cx="-3" cy="0" rx="3.4" ry="2.6" fill="#FFD66B" transform="rotate(-20)" />
      <ellipse cx="3" cy="0" rx="3.4" ry="2.6" fill="#FFD66B" transform="rotate(20)" />
      <rect x="-0.5" y="-2.4" width="1" height="5" rx="0.5" fill={TRUNK} />
    </g>
  );
}

function Rock() {
  return (
    <g>
      <path d="M30 93 q1 -11 11 -11 q10 0 11 11 Z" fill={STONE} />
      <path d="M33 93 q1 -7 8 -7 q7 0 8 7 Z" fill="#C9B9A8" />
    </g>
  );
}

function Log() {
  return (
    <g>
      <rect x="38" y="84" width="28" height="10" rx="5" fill={WOOD} />
      <ellipse cx="66" cy="89" rx="5" ry="5" fill={WOOD_LIGHT} />
      <circle cx="66" cy="89" r="2" fill={WOOD} />
    </g>
  );
}

function Stump() {
  return (
    <g>
      <rect x="44" y="82" width="14" height="12" rx="3" fill={WOOD} />
      <ellipse cx="51" cy="82" rx="7" ry="3" fill={WOOD_LIGHT} />
      <ellipse cx="51" cy="82" rx="3.2" ry="1.4" fill={WOOD} />
    </g>
  );
}

function Fern() {
  return (
    <g stroke={DEEP} strokeWidth="1.6" fill="none" strokeLinecap="round" opacity="0.8">
      <path d="M38 94 q-1 -14 6 -18" />
      <path d="M40 88 q-4 -1 -6 -4" />
      <path d="M41 83 q4 -1 6 -4" />
      <path d="M58 94 q1 -12 -5 -16" />
    </g>
  );
}

const EXTRAS = {
  mushrooms: Mushrooms,
  flowers: Flowers,
  pond: Pond,
  bush: Bush,
  butterfly: Butterfly,
  rock: Rock,
  log: Log,
  stump: Stump,
  fern: Fern,
};

export default function ForestScene({ seed = 1, className = "" }) {
  const preset = PRESETS[(seed - 1) % PRESETS.length];
  const Extra = EXTRAS[preset.extra];
  const Animal = ANIMALS[preset.animal];
  const [ex, ey, es] = preset.extraAt;
  const extraTransform = `translate(${ex} ${ey}) scale(${es}) translate(-50 -88)`;

  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`sky-${seed}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#EAF7E4" />
          <stop offset="100%" stopColor="#FFF8E1" />
        </linearGradient>
        <clipPath id={`clip-${seed}`}>
          <rect width="100" height="100" rx="20" />
        </clipPath>
      </defs>

      <g clipPath={`url(#clip-${seed})`}>
        <rect width="100" height="100" fill={`url(#sky-${seed})`} />
        <circle cx={preset.sun[0]} cy={preset.sun[1]} r="9" fill="#FFD66B" opacity="0.9" />
        <path d="M0 74 Q26 52 56 70 T100 62 L100 100 L0 100 Z" fill={FAR_HILL} />
        <path d="M0 86 Q34 74 66 84 T100 82 L100 100 L0 100 Z" fill={NEAR_HILL} />

        {preset.trees.map(([x, height], i) => (
          <Tree key={`${x}-${height}`} x={x} height={height} tone={i % 2 === 0 ? MID : DEEP} />
        ))}

        <g transform={extraTransform}>
          <Extra />
        </g>

        <ellipse cx="50" cy="96" ry="4.5" rx="22" fill={DEEP} opacity="0.12" />

        <g data-animal={preset.animal} transform="translate(50 95) scale(2.1)">
          <Animal />
        </g>
      </g>
    </svg>
  );
}