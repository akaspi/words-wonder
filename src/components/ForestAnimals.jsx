const INK = "#4A2E1E";

function Fox() {
  return (
    <g>
      <path d="M-8 -3 L-15 -9 L-12 -1 Z" fill="#E07A3E" />
      <ellipse cx="-1" cy="-5" rx="8" ry="5" fill="#E07A3E" />
      <rect x="-5" y="-3" width="2" height="3" rx="1" fill="#C4632C" />
      <rect x="2" y="-3" width="2" height="3" rx="1" fill="#C4632C" />
      <circle cx="8" cy="-9" r="4" fill="#E07A3E" />
      <path d="M5 -12 L6 -16.5 L8.6 -12.5 Z" fill="#E07A3E" />
      <path d="M9 -12 L11.4 -16 L13 -11.6 Z" fill="#E07A3E" />
      <path d="M8 -6.6 q3.4 0 3.8 -2.2" stroke="#FFF6E8" strokeWidth="1.5" fill="none" />
      <circle cx="9.6" cy="-9.8" r="0.8" fill={INK} />
    </g>
  );
}

function Rabbit() {
  return (
    <g>
      <circle cx="-7" cy="-4" r="2.6" fill="#F4EDE4" />
      <ellipse cx="-1" cy="-4.5" rx="6.5" ry="4.2" fill="#F4EDE4" />
      <rect x="-4" y="-3" width="2" height="3" rx="1" fill="#DCD2C6" />
      <rect x="1.5" y="-3" width="2" height="3" rx="1" fill="#DCD2C6" />
      <circle cx="6.5" cy="-9.5" r="3.6" fill="#F4EDE4" />
      <rect x="4.8" y="-18" width="2.2" height="7.5" rx="1.1" fill="#F4EDE4" />
      <rect x="8.4" y="-17.5" width="2.2" height="7" rx="1.1" fill="#F4EDE4" />
      <circle cx="7.6" cy="-9.8" r="0.7" fill={INK} />
    </g>
  );
}

function Deer() {
  return (
    <g>
      <ellipse cx="0" cy="-5" rx="9" ry="4.6" fill="#B98A63" />
      <rect x="-6" y="-4" width="1.8" height="4" fill="#8B5A38" />
      <rect x="2.6" y="-4" width="1.8" height="4" fill="#8B5A38" />
      <circle cx="8.5" cy="-10" r="3.2" fill="#B98A63" />
      <path d="M7 -12.6 l-1 -4 M6 -14.4 l-2 -1.6 M8.6 -12.8 l1.6 -4.4 M10 -14.6 l2 -1.4" stroke="#795548" strokeWidth="1.1" strokeLinecap="round" fill="none" />
      <circle cx="9.6" cy="-10.4" r="0.7" fill={INK} />
    </g>
  );
}

function Owl() {
  return (
    <g>
      <ellipse cx="0" cy="-7" rx="6" ry="7" fill="#8B6A4A" />
      <path d="M-5 -12.5 l-0.6 -4.5 l3.4 2.8 Z" fill="#8B6A4A" />
      <path d="M5 -12.5 l0.6 -4.5 l-3.4 2.8 Z" fill="#8B6A4A" />
      <ellipse cx="0" cy="-4" rx="4" ry="3" fill="#B08D6A" />
      <circle cx="-2.4" cy="-8.6" r="2.2" fill="#FFF6DC" />
      <circle cx="2.4" cy="-8.6" r="2.2" fill="#FFF6DC" />
      <circle cx="-2.4" cy="-8.6" r="1" fill={INK} />
      <circle cx="2.4" cy="-8.6" r="1" fill={INK} />
    </g>
  );
}

function Squirrel() {
  return (
    <g>
      <path d="M-6 -2 q-9 -3 -7 -11 q1.6 -5 5.6 -2.4 q-3.4 4 -0.6 8.4" fill="#C4854F" />
      <ellipse cx="0" cy="-5" rx="6" ry="4.6" fill="#A9744A" />
      <rect x="-3.4" y="-3" width="1.8" height="3" rx="0.9" fill="#8B5A38" />
      <rect x="1.6" y="-3" width="1.8" height="3" rx="0.9" fill="#8B5A38" />
      <circle cx="5.4" cy="-9" r="3.2" fill="#A9744A" />
      <circle cx="4.4" cy="-13" r="1.3" fill="#A9744A" />
      <circle cx="6.6" cy="-13" r="1.3" fill="#A9744A" />
      <circle cx="6.4" cy="-9.4" r="0.7" fill={INK} />
    </g>
  );
}

function Bear() {
  return (
    <g>
      <ellipse cx="0" cy="-6" rx="8" ry="6" fill="#795548" />
      <circle cx="-6" cy="-11.4" r="2.2" fill="#795548" />
      <circle cx="6" cy="-11.4" r="2.2" fill="#795548" />
      <circle cx="0" cy="-9.5" r="4.6" fill="#8B6A4A" />
      <circle cx="-1.6" cy="-10.4" r="0.7" fill={INK} />
      <circle cx="1.6" cy="-10.4" r="0.7" fill={INK} />
      <ellipse cx="0" cy="-8.4" rx="1.2" ry="0.9" fill="#5E4034" />
    </g>
  );
}

function Hedgehog() {
  return (
    <g>
      <path d="M-9 0 q0 -9 9 -9 q9 0 9 9 Z" fill="#9A7A5C" />
      <path
        d="M-7.6 -4 l1.6 -3 l1.2 3 l1.6 -3 l1.2 3 l1.6 -3 l1.2 3 l1.6 -3 l1.2 3"
        stroke="#6E5340"
        strokeWidth="1.4"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="6.4" cy="-3.6" r="0.8" fill={INK} />
      <circle cx="7.6" cy="-1.6" r="0.9" fill="#5E4034" />
    </g>
  );
}

function Mouse() {
  return (
    <g>
      <path d="M-6 -3 q-6 1.5 -7 -3" stroke="#B9B2AA" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      <ellipse cx="0" cy="-4" rx="6" ry="4" fill="#B9B2AA" />
      <circle cx="-3" cy="-9.6" r="2.8" fill="#CFC7BE" />
      <circle cx="3" cy="-10.4" r="2.4" fill="#B9B2AA" />
      <ellipse cx="1.5" cy="-7.6" rx="4.4" ry="3.4" fill="#CFC7BE" />
      <circle cx="0.6" cy="-8" r="0.6" fill={INK} />
      <circle cx="3.4" cy="-8" r="0.6" fill={INK} />
      <circle cx="4.6" cy="-6.8" r="0.7" fill="#8A7F76" />
    </g>
  );
}

function Snail() {
  return (
    <g>
      <path d="M-9 0 q0 -3 3 -3 l8 0 q3 0 3.4 -3" stroke="#D9B98F" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      <circle cx="-1" cy="-6.5" r="5.2" fill="#C4854F" />
      <circle cx="-1" cy="-6.5" r="2.6" fill="#E3B98C" />
      <path d="M-4.5 -9.6 l-1.4 -4 M2.6 -9.4 l2 -3.4" stroke="#C9A27A" strokeWidth="1.1" strokeLinecap="round" />
    </g>
  );
}

function Frog() {
  return (
    <g>
      <ellipse cx="0" cy="-4" ry="4.4" rx="7" fill="#5BBD83" />
      <circle cx="-3.4" cy="-8.4" r="2.4" fill="#5BBD83" />
      <circle cx="3.4" cy="-8.4" r="2.4" fill="#5BBD83" />
      <circle cx="-3.4" cy="-8.4" r="1.1" fill="#FFF6DC" />
      <circle cx="3.4" cy="-8.4" r="1.1" fill="#FFF6DC" />
      <circle cx="-3.4" cy="-8.4" r="0.6" fill={INK} />
      <circle cx="3.4" cy="-8.4" r="0.6" fill={INK} />
      <path d="M-3.6 -2 q3.6 1.8 7.2 0" stroke="#2F7C50" strokeWidth="1.1" fill="none" strokeLinecap="round" />
    </g>
  );
}

export const ANIMALS = {
  fox: Fox,
  rabbit: Rabbit,
  deer: Deer,
  owl: Owl,
  squirrel: Squirrel,
  bear: Bear,
  hedgehog: Hedgehog,
  mouse: Mouse,
  snail: Snail,
  frog: Frog,
};