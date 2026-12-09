const LEAVES = [
  { top: "12%", left: "8%", delay: "0s" },
  { top: "26%", left: "82%", delay: "1.4s" },
  { top: "62%", left: "12%", delay: "2.6s" },
  { top: "72%", left: "86%", delay: "0.8s" },
  { top: "44%", left: "90%", delay: "3.2s" },
];

export default function ForestBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-gradient-to-b from-[#E9F7E8] via-[#F5FBEC] to-[#FFF6DC]"
    >
      <div className="absolute -top-24 -right-16 h-72 w-72 rounded-full bg-[#FFD66B] opacity-40 blur-3xl" />
      <div className="absolute top-1/3 -left-24 h-80 w-80 rounded-full bg-[#43A66F] opacity-15 blur-3xl" />

      <svg
        className="absolute bottom-0 left-0 w-full"
        viewBox="0 0 400 140"
        preserveAspectRatio="none"
      >
        <path d="M0 92 Q60 42 130 82 T260 72 T400 102 L400 140 L0 140 Z" fill="#43A66F" opacity="0.16" />
        <path d="M0 112 Q80 72 160 106 T320 102 T400 120 L400 140 L0 140 Z" fill="#43A66F" opacity="0.26" />
      </svg>

      {LEAVES.map((leaf) => (
        <svg
          key={leaf.top + leaf.left}
          className="forest-float absolute h-8 w-8 text-[#43A66F]/30"
          style={{ top: leaf.top, left: leaf.left, animationDelay: leaf.delay }}
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 2C7 2 3 6 3 11c0 4 3 7 7 8 1-5 4-8 8-9-1 5-4 8-8 9 5 1 11-3 11-11 0-3-2-6-6-6Z" />
        </svg>
      ))}
    </div>
  );
}