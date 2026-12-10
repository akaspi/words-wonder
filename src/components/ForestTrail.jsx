import { useEffect, useId, useRef, useState } from "react";

const HEIGHT = 64;

// A winding dirt trail that links one clearing to the next.
//   state "locked"  — grey: the clearing it leads to is not open yet
//   state "open"    — coloured
//   state "filling" — colour runs down the trail, from the finished clearing to the new one
export default function ForestTrail({ dir = "right", state = "open" }) {
  const box = useRef(null);
  const maskId = useId();
  const [width, setWidth] = useState(0);

  // Drawn in real pixels, so the trail keeps its shape (and the fill its pace) at any screen width.
  useEffect(() => {
    const measure = () => setWidth(box.current?.clientWidth ?? 0);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);

  const near = width * 0.16;
  const far = width * 0.84;
  const [from, to] = dir === "right" ? [near, far] : [far, near];
  const path = `M${from} 0 C ${from} ${HEIGHT * 0.55}, ${to} ${HEIGHT * 0.38}, ${to} ${HEIGHT}`;

  const ground = { d: path, fill: "none", strokeWidth: 13, strokeLinecap: "round" };
  const steps = { d: path, fill: "none", strokeWidth: 2.6, strokeDasharray: "5 8", strokeLinecap: "round" };

  return (
    <div ref={box} aria-hidden="true" className="h-16 w-full">
      {width > 0 && (
        <svg width={width} height={HEIGHT} viewBox={`0 0 ${width} ${HEIGHT}`} className="block overflow-visible">
          <path {...ground} stroke="#E6EBE3" />
          <path {...steps} stroke="#B4BDB1" opacity="0.8" />

          {state !== "locked" && (
            <>
              {state === "filling" && (
                <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="-10" width={width} height={HEIGHT + 20}>
                  <path
                    d={path}
                    fill="none"
                    stroke="white"
                    strokeWidth="20"
                    pathLength="1"
                    strokeDasharray="1"
                    className="trail-fill"
                  />
                </mask>
              )}
              <g mask={state === "filling" ? `url(#${maskId})` : undefined}>
                <path {...ground} stroke="#F1E4C8" />
                <path {...steps} stroke="#8A5A33" />
              </g>
            </>
          )}
        </svg>
      )}
    </div>
  );
}
