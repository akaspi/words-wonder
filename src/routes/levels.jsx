import { useEffect, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import ForestBackdrop from "@/components/ForestBackdrop";
import PlayerBar from "@/components/PlayerBar";
import LevelNode from "@/components/LevelNode";
import ForestTrail from "@/components/ForestTrail";
import { useGame } from "@/lib/useGame";
import { isLevelUnlocked } from "@/lib/gameStore";
import { LEVELS } from "@/lib/vocabulary";

export const Route = createFileRoute("/levels")({
  validateSearch: (search) => ({ focus: search.focus ? Number(search.focus) : undefined }),
  head: () => ({
    meta: [{ title: "השביל ביער · מילים במשחק" }],
  }),
  component: LevelsPage,
});

// When each step of the arrival sequence starts, in milliseconds after the page opens.
// The fill itself takes 1.3s (.trail-fill in index.css) and the glow 3.3s (.level-unlock).
const ARRIVAL = { fillAt: 800, glowAt: 2100, endAt: 5600 };

function LevelsPage() {
  const { focus } = Route.useSearch();
  const { ready, active } = useGame();
  const navigate = useNavigate();
  // Arriving from a finished level plays a short sequence on the level that comes next:
  // "wait" (still grey) -> "fill" (colour runs down the trail to it) -> "glow" (the box lights up).
  const [arrival, setArrival] = useState(focus ? "wait" : null);

  useEffect(() => {
    if (ready && !active) navigate({ to: "/" });
  }, [ready, active, navigate]);

  useEffect(() => {
    if (!ready || !active || !focus) return;
    setArrival("wait");
    const timers = [
      setTimeout(() => {
        document
          .getElementById(`level-${focus}`)
          ?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 200),
      setTimeout(() => setArrival("fill"), ARRIVAL.fillAt),
      setTimeout(() => setArrival("glow"), ARRIVAL.glowAt),
      setTimeout(() => setArrival(null), ARRIVAL.endAt),
    ];
    return () => timers.forEach(clearTimeout);
  }, [ready, active?.id, focus]);

  if (!ready || !active) return <div className="min-h-screen" />;

  const isOpen = (level) => isLevelUnlocked(active, level.id);
  // The level the sequence is playing on, until the sequence is over.
  const isArriving = (level) => arrival !== null && level.id === focus && isOpen(level);
  // The trail leading into a level is coloured once that level is open.
  const trailState = (level) => {
    if (!isOpen(level)) return "locked";
    if (!isArriving(level)) return "open";
    return arrival === "wait" ? "locked" : arrival === "fill" ? "filling" : "open";
  };

  const cleared = LEVELS.filter((level) => (active.levels?.[level.id]?.stars ?? 0) > 0).length;

  return (
    <div className="relative min-h-screen">
      <ForestBackdrop />
      <main className="mx-auto w-full max-w-xl px-5 py-6">
        <PlayerBar profile={active} />

        <header className="mt-8 text-center">
          <h1 dir="rtl" className="font-hebrew text-3xl font-bold text-[#3A2E24]">השביל ביער</h1>
          <p dir="rtl" className="mt-1 font-hebrew text-sm text-[#795548]">
            עברתם {cleared} מתוך {LEVELS.length} קרחות יער
          </p>
        </header>

        <div className="mt-7 pb-16">
          {LEVELS.map((level, index) => (
            <div key={level.id}>
              {index > 0 && (
                <ForestTrail
                  dir={index % 2 === 1 ? "right" : "left"}
                  state={trailState(level)}
                />
              )}
              <LevelNode
                level={level}
                progress={active.levels?.[level.id]}
                index={index}
                locked={!isOpen(level) || (isArriving(level) && arrival !== "glow")}
                highlight={isArriving(level) && arrival === "glow"}
              />
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}