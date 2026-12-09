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

function LevelsPage() {
  const { focus } = Route.useSearch();
  const { ready, active } = useGame();
  const navigate = useNavigate();
  const [highlight, setHighlight] = useState(null);

  useEffect(() => {
    if (ready && !active) navigate({ to: "/" });
  }, [ready, active, navigate]);

  // A level just opened up: scroll to it and make it glow, so the child sees where to go.
  useEffect(() => {
    if (!ready || !active || !focus) return;
    setHighlight(focus);
    const scroll = setTimeout(() => {
      document
        .getElementById(`level-${focus}`)
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 200);
    const clear = setTimeout(() => setHighlight(null), 4200);
    return () => {
      clearTimeout(scroll);
      clearTimeout(clear);
    };
  }, [ready, active?.id, focus]);

  if (!ready || !active) return <div className="min-h-screen" />;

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
              {index > 0 && <ForestTrail dir={index % 2 === 1 ? "right" : "left"} />}
              <LevelNode
                level={level}
                progress={active.levels?.[level.id]}
                index={index}
                locked={!isLevelUnlocked(active, level.id)}
                highlight={highlight === level.id}
              />
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}