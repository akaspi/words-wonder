import { useEffect } from "react";
import { Clover, Star, Trophy } from "lucide-react";

const COLORS = ["#43A66F", "#FFD66B", "#B9E8B4", "#E4776B", "#795548"];

// Confetti from both sides of the screen for a few seconds. Returns a function that stops it.
function startFireworks() {
  let stopped = false;
  let interval;
  import("canvas-confetti").then(({ default: confetti }) => {
    if (stopped) return;
    const shoot = () => {
      confetti({ particleCount: 40, angle: 60, spread: 70, origin: { x: 0, y: 0.7 }, colors: COLORS });
      confetti({ particleCount: 40, angle: 120, spread: 70, origin: { x: 1, y: 0.7 }, colors: COLORS });
    };
    shoot();
    interval = setInterval(shoot, 450);
    setTimeout(() => clearInterval(interval), 3600);
  });
  return () => {
    stopped = true;
    clearInterval(interval);
  };
}

// Where the little stars sit around the trophy, and when each one starts twinkling.
const STARS = [
  { className: "-left-7 top-1 h-6 w-6", delay: "0s" },
  { className: "-right-8 top-5 h-5 w-5", delay: "0.5s" },
  { className: "-left-4 -bottom-1 h-4 w-4", delay: "0.9s" },
  { className: "-right-3 -top-3 h-4 w-4", delay: "1.3s" },
];

// The closing screen, shown after the last question of the last level.
export default function GameFinale({ correct, total, onDone }) {
  useEffect(startFireworks, []);

  return (
    <div className="pop-in rounded-[32px] border-2 border-[#CDEBD6] bg-white/92 p-8 text-center shadow-[0_20px_45px_-28px_rgba(67,166,111,0.7)]">
      <div className="relative mx-auto h-24 w-24">
        <span className="finale-bounce flex h-24 w-24 items-center justify-center rounded-full bg-[#FFF3CC] shadow-[0_6px_0_#F0D98C]">
          <Trophy className="h-12 w-12 text-[#D9A520]" strokeWidth={2.2} />
        </span>
        {STARS.map((star) => (
          <Star
            key={star.className}
            className={`finale-twinkle absolute fill-[#FFD66B] text-[#E0AE28] ${star.className}`}
            style={{ animationDelay: star.delay }}
          />
        ))}
      </div>

      <h1
        dir="rtl"
        className="finale-rise mt-6 font-hebrew text-3xl font-bold text-[#3A2E24]"
        style={{ animationDelay: "0.25s" }}
      >
        סיימתם את כל המשחק!
      </h1>
      <p
        dir="rtl"
        className="finale-rise mt-2 font-hebrew text-[15px] text-[#795548]"
        style={{ animationDelay: "0.45s" }}
      >
        עברתם את כל השביל ביער. בסיבוב האחרון עניתם נכון {correct} מתוך {total} בניסיון הראשון.
      </p>

      <p
        dir="rtl"
        className="finale-rise mt-6 flex items-center justify-center gap-2 rounded-2xl bg-[#E9F7E8] px-5 py-4 font-hebrew text-2xl font-bold text-[#2F7C50]"
        style={{ animationDelay: "0.9s" }}
      >
        <Clover className="finale-sway h-7 w-7 shrink-0" />
        בהצלחה בבוחן!
      </p>

      <button
        type="button"
        onClick={onDone}
        className="mt-7 w-full rounded-2xl bg-[#43A66F] px-6 py-4 font-hebrew text-lg font-bold text-white shadow-[0_6px_0_#2F7C50] transition active:translate-y-1 active:shadow-none"
      >
        חזרה למפה
      </button>
    </div>
  );
}
