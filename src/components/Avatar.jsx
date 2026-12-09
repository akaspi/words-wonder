export const AVATARS = [
  { id: "noa", name: "נועה", style: "long", skin: "#F7CBA6", hair: "#4A2E1E", shirt: "#43A66F", bg: "#E9F7E8" },
  { id: "maya", name: "מאיה", style: "pigtails", skin: "#E8B08A", hair: "#8A4B2A", shirt: "#FFD66B", bg: "#FFF6DC" },
  { id: "tamar", name: "תמר", style: "bun", skin: "#C98A62", hair: "#2E1C14", shirt: "#7BC4A4", bg: "#E9F7E8" },
  { id: "yael", name: "יעל", style: "curly", skin: "#F2C4A0", hair: "#B5651D", shirt: "#F49BB7", bg: "#FFF1F4" },
  { id: "shira", name: "שירה", style: "bob", skin: "#A9673F", hair: "#20120C", shirt: "#FFD66B", bg: "#FFF6DC" },
  { id: "amit", name: "עמיט", style: "short", skin: "#F7CBA6", hair: "#5B3A26", shirt: "#43A66F", bg: "#E9F7E8" },
  { id: "yonatan", name: "יונתן", style: "spiky", skin: "#C98A62", hair: "#3B2416", shirt: "#FFD66B", bg: "#FFF6DC" },
  { id: "omer", name: "עומר", style: "side", skin: "#F7CBA6", hair: "#A65C2E", shirt: "#5CB98A", bg: "#E9F7E8" },
  { id: "eitan", name: "איתי", style: "curly", skin: "#8D5A3B", hair: "#221510", shirt: "#FFC857", bg: "#FFF6DC" },
  { id: "amit2", name: "עמית", style: "buzz", skin: "#E8B08A", hair: "#5A3A22", shirt: "#43A66F", bg: "#E9F7E8" },
];

export function getAvatar(id) {
  return AVATARS.find((a) => a.id === id) ?? AVATARS[0];
}

function HairBack({ style, color }) {
  if (style === "long") return <rect x="22" y="26" width="56" height="52" rx="28" fill={color} />;
  if (style === "bob") return <rect x="23" y="25" width="54" height="40" rx="27" fill={color} />;
  if (style === "pigtails")
    return (
      <g fill={color}>
        <circle cx="17" cy="52" r="11" />
        <circle cx="83" cy="52" r="11" />
        <circle cx="50" cy="46" r="28" />
      </g>
    );
  if (style === "bun")
    return (
      <g fill={color}>
        <circle cx="50" cy="14" r="10" />
        <circle cx="50" cy="46" r="28" />
      </g>
    );
  if (style === "curly")
    return (
      <g fill={color}>
        <circle cx="28" cy="34" r="13" />
        <circle cx="50" cy="24" r="15" />
        <circle cx="72" cy="34" r="13" />
        <circle cx="25" cy="54" r="10" />
        <circle cx="75" cy="54" r="10" />
      </g>
    );
  return <circle cx="50" cy="46" r="27" fill={color} />;
}

function HairFront({ style, color }) {
  if (style === "spiky")
    return (
      <g fill={color}>
        <path d="M30 36 L34 18 L42 31 L48 15 L54 31 L62 18 L69 36 Z" />
        <path d="M26 45 C28 30 38 24 50 24 C62 24 72 30 74 45 C68 34 60 31 50 31 C40 31 32 34 26 45 Z" />
      </g>
    );
  if (style === "side")
    return (
      <path
        d="M26 45 C26 28 36 22 50 22 C64 22 74 28 74 45 C70 36 62 31 52 32 C40 33 30 36 26 45 Z"
        fill={color}
      />
    );
  return (
    <path
      d="M26 45 C26 28 36 22 50 22 C64 22 74 28 74 45 C70 34 62 30 50 30 C38 30 30 34 26 45 Z"
      fill={color}
    />
  );
}

export default function Avatar({ id, size = 88, className = "" }) {
  const avatar = getAvatar(id);
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={className}
      role="img"
      aria-label={avatar.name}
    >
      <circle cx="50" cy="50" r="50" fill={avatar.bg} />
      <path d="M20 100 C20 81 33 72 50 72 C67 72 80 81 80 100 Z" fill={avatar.shirt} />
      <HairBack style={avatar.style} color={avatar.hair} />
      <circle cx="26" cy="49" r="4" fill={avatar.skin} />
      <circle cx="74" cy="49" r="4" fill={avatar.skin} />
      <circle cx="50" cy="48" r="24" fill={avatar.skin} />
      <HairFront style={avatar.style} color={avatar.hair} />
      <circle cx="42" cy="48" r="2.6" fill="#2F2119" />
      <circle cx="58" cy="48" r="2.6" fill="#2F2119" />
      <ellipse cx="37" cy="56" rx="4" ry="2.6" fill="#F58FA0" opacity="0.5" />
      <ellipse cx="63" cy="56" rx="4" ry="2.6" fill="#F58FA0" opacity="0.5" />
      <path
        d="M44 57 Q50 63 56 57"
        stroke="#8A4B36"
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}