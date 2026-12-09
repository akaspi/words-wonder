import { Link } from "@tanstack/react-router";
import { Lock, Star } from "lucide-react";
import ForestScene from "@/components/ForestScene";

const STAR_LOOK = {
  green: "fill-[#43A66F] text-[#2F7C50]",
  red: "fill-[#E4776B] text-[#B4453A]",
  empty: "fill-transparent text-[#CDEBD6]",
};

export default function LevelNode({ level, progress, index, locked = false, highlight = false }) {
  const alignRight = index % 2 === 1;
  const results = progress?.results ?? {};
  const order = progress?.order ?? [];

  const shell = `flex items-center gap-3 rounded-[26px] border-2 p-2 pr-4 ${
    locked
      ? "border-[#E4EFE2] bg-white/45"
      : "border-[#CDEBD6] bg-white/85 shadow-[0_6px_0_#DCEFDD] transition active:translate-y-1 active:shadow-none"
  } ${highlight ? "level-unlock ring-4 ring-[#FFD66B]" : ""}`;

  const content = (
    <>
      <span className="relative block h-[72px] w-[72px] shrink-0">
        <span
          className={`block h-full w-full overflow-hidden rounded-[20px] border border-[#CDEBD6] ${
            locked ? "opacity-45 grayscale" : ""
          }`}
        >
          <ForestScene seed={level.id} className="h-full w-full" />
        </span>
        <span
          className={`absolute -left-1.5 -top-1.5 flex h-6 w-6 items-center justify-center rounded-full font-heading text-xs font-bold ring-2 ring-white ${
            locked
              ? "bg-[#E4EFE2] text-[#8C9B88]"
              : "bg-[#FFD66B] text-[#3A2E24] shadow-[0_2px_0_#D9AE3C]"
          }`}
        >
          {level.id}
        </span>
      </span>

      <span className="flex flex-col gap-1.5">
        <span
          dir="rtl"
          className={`font-hebrew text-sm font-semibold ${
            locked ? "text-[#795548]/55" : "text-[#3A2E24]"
          }`}
        >
          {level.titleHe}
        </span>
        {locked ? (
          <span dir="rtl" className="flex items-center gap-1 font-hebrew text-xs text-[#795548]/60">
            <Lock className="h-3.5 w-3.5" />
            נפתח אחרי השלב הקודם
          </span>
        ) : (
          <span
            className="grid gap-1"
            style={{ gridTemplateColumns: `repeat(${Math.ceil(level.words.length / 2)}, 1rem)` }}
          >
            {level.words.map((word, slot) => {
              const answered = order[slot];
              const state = !answered ? "empty" : results[answered] ? "green" : "red";
              return (
                <Star
                  key={word.en}
                  className={`h-4 w-4 ${STAR_LOOK[state]}`}
                  strokeWidth={2}
                />
              );
            })}
          </span>
        )}
      </span>
    </>
  );

  return (
    <div
      id={`level-${level.id}`}
      className={`flex w-full ${alignRight ? "justify-end" : "justify-start"}`}
    >
      {locked ? (
        <div aria-disabled="true" className={shell}>
          {content}
        </div>
      ) : (
        <Link
          to="/play/$levelId"
          params={{ levelId: String(level.id) }}
          aria-label={`שלב ${level.id}`}
          className={shell}
        >
          {content}
        </Link>
      )}
    </div>
  );
}