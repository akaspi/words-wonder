// A winding dirt trail that links one clearing to the next.
export default function ForestTrail({ dir = "right" }) {
  const path =
    dir === "right"
      ? "M16 0 C 16 30, 84 20, 84 52"
      : "M84 0 C 84 26, 16 18, 16 52";

  return (
    <svg
      viewBox="0 0 100 52"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="h-16 w-full"
    >
      <path
        d={path}
        fill="none"
        stroke="#F1E4C8"
        strokeWidth="13"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d={path}
        fill="none"
        stroke="#C79A6B"
        strokeWidth="2.4"
        strokeDasharray="5 8"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        opacity="0.75"
      />
    </svg>
  );
}