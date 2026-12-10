import { useEffect, useMemo, useRef, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Check, X } from "lucide-react";
import ForestBackdrop from "@/components/ForestBackdrop";
import SpeakButton from "@/components/SpeakButton";
import GameFinale from "@/components/GameFinale";
import { ALL_WORDS, LEVELS, getLevel } from "@/lib/vocabulary";
import { useGame } from "@/lib/useGame";
import { finishLevel, isLevelUnlocked, saveLevelSession } from "@/lib/gameStore";

export const Route = createFileRoute("/play/$levelId")({
  head: () => ({
    meta: [{ title: "משחקים · מילים במשחק" }],
  }),
  component: PlayPage,
});

function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildChoices(word, pool) {
  const distractors = shuffle(pool.filter((w) => w.en !== word.en && w.he !== word.he)).slice(0, 2);
  return shuffle([word, ...distractors]);
}

async function celebrate(big) {
  const { default: confetti } = await import("canvas-confetti");
  confetti({
    particleCount: big ? 110 : 45,
    spread: big ? 90 : 60,
    origin: { y: 0.72 },
    colors: ["#43A66F", "#FFD66B", "#B9E8B4", "#795548"],
  });
}

const isLastLevel = (level) => level.id === LEVELS[LEVELS.length - 1].id;

function PlayPage() {
  const { levelId } = Route.useParams();
  const level = getLevel(levelId);
  const { ready, active, refresh } = useGame();
  const navigate = useNavigate();
  const timer = useRef(null);
  const [game, setGame] = useState(null);

  // Resumes a half-played round instead of starting the level over.
  const startRound = () => {
    const progress = active?.levels?.[level.id];
    const saved = progress?.session;
    const queue = saved?.remaining?.length
      ? saved.remaining
          .map((en) => level.words.find((word) => word.en === en))
          .filter(Boolean)
      : shuffle(level.words);
    return {
      queue,
      pos: 0,
      picked: null,
      missed: saved?.missed ?? [],
      order: progress?.order ?? [],
      results: progress?.results ?? {},
      done: false,
    };
  };

  useEffect(() => {
    if (level && active) setGame(startRound());
    return () => clearTimeout(timer.current);
  }, [levelId, active?.id]);

  // Nobody is playing yet (a fresh device, or a shared link): start at the player picker.
  useEffect(() => {
    if (ready && !active) navigate({ to: "/", replace: true });
  }, [ready, active, navigate]);

  // Levels open one after another: a locked level sends the player back to the path.
  useEffect(() => {
    if (!ready || !active || !level) return;
    if (!isLevelUnlocked(active, level.id)) navigate({ to: "/levels", replace: true });
  }, [ready, active?.id, level?.id]);

  useEffect(() => {
    if (!game?.done || !active || !level) return;
    const missed = new Set(game.missed).size;
    const stars = missed === 0 ? 3 : missed <= 2 ? 2 : 1;
    finishLevel(active.id, level.id, {
      stars,
      firstTry: level.words.length - missed,
      total: level.words.length,
      order: game.order,
      results: game.results,
    });
    refresh();
    // The last level ends with its own, bigger celebration (GameFinale).
    if (stars === 3 && !isLastLevel(level)) celebrate(true);
  }, [game?.done]);

  const current = game && !game.done ? game.queue[game.pos] : null;
  const choices = useMemo(
    () => (current ? buildChoices(current, level.words.length >= 3 ? level.words : ALL_WORDS) : []),
    [current, level],
  );

  if (!level) {
    return (
      <div className="relative min-h-screen">
        <ForestBackdrop />
        <main className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center px-5 text-center">
          <p dir="rtl" className="font-hebrew text-2xl font-bold text-[#3A2E24]">
            הקרחה הזו לא נמצאת במפה.
          </p>
          <Link to="/levels" className="mt-5 rounded-2xl bg-[#43A66F] px-6 py-3 font-hebrew font-bold text-white">
            חזרה למפה
          </Link>
        </main>
      </div>
    );
  }

  if (!ready || !active) return <div className="min-h-screen" />;
  if (!game) return <div className="min-h-screen" />;

  const total = level.words.length;
  const missed = new Set(game.missed).size;
  const correctCount = Object.values(game.results).filter(Boolean).length;

  const answer = (choice) => {
    if (game.picked || game.done) return;
    const isRight = choice.he === current.he;
    const queue = isRight ? game.queue : [...game.queue, current];
    const order = game.order.includes(current.en) ? game.order : [...game.order, current.en];
    const results = { ...game.results, [current.en]: isRight || game.results[current.en] === true };
    const missedWords = isRight ? game.missed : [...game.missed, current.en];

    setGame({ ...game, queue, order, results, missed: missedWords, picked: choice.he });
    saveLevelSession(active.id, level.id, {
      order,
      results,
      missed: missedWords,
      remaining: queue.slice(game.pos + 1).map((word) => word.en),
    });
    refresh();
    if (isRight) celebrate(false);

    timer.current = setTimeout(
      () => {
        setGame((prev) => {
          const pos = prev.pos + 1;
          if (pos >= prev.queue.length) return { ...prev, pos, done: true };
          return { ...prev, pos, picked: null };
        });
      },
      isRight ? 850 : 2400,
    );
  };

  if (game.done) {
    const nextLevel = LEVELS.find((item) => item.id === level.id + 1);
    const praise =
      missed === 0
        ? "סיבוב מושלם! היער נוצץ משמחה."
        : missed <= 2
          ? "כמעט מושלם. עבודה נהדרת!"
          : "סיימתם! המילים המאתגרות יחזרו בסיבוב הבא.";

    if (isLastLevel(level)) {
      return (
        <div className="relative min-h-screen">
          <ForestBackdrop />
          <main className="mx-auto flex min-h-screen w-full max-w-md flex-col justify-center px-5 py-10">
            <GameFinale
              correct={total - missed}
              total={total}
              onDone={() => navigate({ to: "/levels" })}
            />
          </main>
        </div>
      );
    }

    return (
      <div className="relative min-h-screen">
        <ForestBackdrop />
        <main className="mx-auto flex min-h-screen w-full max-w-md flex-col justify-center px-5 py-10">
          <div className="pop-in rounded-[32px] border-2 border-[#CDEBD6] bg-white/92 p-8 text-center shadow-[0_20px_45px_-28px_rgba(67,166,111,0.7)]">
            <p dir="rtl" className="font-hebrew text-sm font-bold text-[#43A66F]">
              {level.titleHe}
            </p>
            <h1 dir="rtl" className="mt-4 font-hebrew text-3xl font-bold text-[#3A2E24]">
              {missed === 0 ? "סיבוב מושלם!" : "סיימתם את הסיבוב"}
            </h1>
            <p dir="rtl" className="mt-2 font-hebrew text-[15px] text-[#795548]">
              עניתם נכון {total - missed} מתוך {total} בניסיון הראשון.
            </p>
            <p dir="rtl" className="mt-1 font-hebrew text-sm text-[#795548]/80">{praise}</p>

            <button
              type="button"
              onClick={() =>
                navigate(
                  nextLevel
                    ? { to: "/levels", search: { focus: nextLevel.id } }
                    : { to: "/levels" },
                )
              }
              className="mt-7 w-full rounded-2xl bg-[#43A66F] px-6 py-4 font-hebrew text-lg font-bold text-white shadow-[0_6px_0_#2F7C50] transition active:translate-y-1 active:shadow-none"
            >
              {nextLevel ? "המשך" : "חזרה למפה"}
            </button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen">
      <ForestBackdrop />
      <main className="mx-auto w-full max-w-xl px-5 py-6">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate({ to: "/levels" })}
            aria-label="חזרה למפה"
            className="rounded-full border-2 border-[#CDEBD6] bg-white p-2 text-[#795548]"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div className="flex-1">
            <p dir="rtl" className="font-hebrew text-base font-semibold text-[#3A2E24]">
              {level.titleHe}
            </p>
            <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#DDEEDC]">
              <div
                className="h-full rounded-full bg-[#43A66F] transition-all duration-500"
                style={{ width: `${Math.round((correctCount / total) * 100)}%` }}
              />
            </div>
          </div>
          <span className="font-heading text-sm font-semibold text-[#795548]">
            {Math.min(correctCount + 1, total)}/{total}
          </span>
        </div>

        <div className="relative mt-8 rounded-[32px] border-2 border-[#CDEBD6] bg-white/92 px-6 py-8 text-center shadow-[0_18px_40px_-30px_rgba(67,166,111,0.8)]">
          <p dir="rtl" className="font-hebrew text-sm font-bold text-[#43A66F]">
            מה זה בעברית?
          </p>
          <p className="mt-4 font-heading text-5xl font-semibold text-[#3A2E24]">{current.en}</p>
          <SpeakButton word={current.en} className="absolute bottom-3 left-3" />
        </div>

        <div className="mt-5 space-y-3">
          {choices.map((choice) => {
            const isRight = choice.he === current.he;
            const isPicked = game.picked === choice.he;
            const revealed = Boolean(game.picked);
            const look = !revealed
              ? "border-[#CDEBD6] bg-white text-[#3A2E24] shadow-[0_5px_0_#DCEFDD] active:translate-y-1 active:shadow-none"
              : isRight
                ? "border-[#43A66F] bg-[#E9F7E8] text-[#2F7C50]"
                : isPicked
                  ? "border-[#E4776B] bg-[#FDEDEA] text-[#B4453A] wiggle"
                  : "border-[#E7F1E4] bg-white/50 text-[#3A2E24]/45";

            return (
              <button
                key={choice.he}
                type="button"
                dir="rtl"
                disabled={Boolean(game.picked)}
                onClick={() => answer(choice)}
                className={`relative flex w-full items-center justify-center rounded-2xl border-2 px-5 py-4 font-hebrew text-2xl transition ${look}`}
              >
                <span>{choice.he}</span>
                {game.picked && isRight && (
                  <Check className="absolute right-4 h-5 w-5" strokeWidth={3} />
                )}
                {game.picked && isPicked && !isRight && (
                  <X className="absolute right-4 h-5 w-5" strokeWidth={3} />
                )}
              </button>
            );
          })}
        </div>

        <p dir="rtl" className="mt-5 min-h-[24px] text-center font-hebrew text-base text-[#795548]">
          {game.picked
            ? game.picked === current.he
              ? "נכון מאוד!"
              : `התשובה הנכונה: ${current.he}`
            : " "}
        </p>
      </main>
    </div>
  );
}