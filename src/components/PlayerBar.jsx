import { Link } from "@tanstack/react-router";
import { Home, Settings } from "lucide-react";
import Avatar from "@/components/Avatar";
import { countStars } from "@/lib/gameStore";

export default function PlayerBar({ profile }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <span className="rounded-full border-2 border-[#CDEBD6] bg-white p-1">
          <Avatar id={profile.avatar} size={44} />
        </span>
        <div>
          <p dir="rtl" className="font-hebrew text-[12px] font-bold text-[#43A66F]">שחקן</p>
          <p dir="rtl" className="font-hebrew text-lg font-bold leading-tight text-[#3A2E24]">
            {profile.name}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span className="flex items-center gap-1 rounded-full bg-[#FFD66B]/40 px-3 py-1.5 font-heading text-sm font-semibold text-[#795548]">
          ⭐ {countStars(profile)}
        </span>
        <Link
          to="/"
          search={{ pick: 1 }}
          className="rounded-full border-2 border-[#CDEBD6] bg-white p-2 text-[#795548] transition hover:border-[#43A66F]"
          aria-label="דף הבית"
        >
          <Home className="h-5 w-5" />
        </Link>
        <Link
          to="/profile"
          className="rounded-full border-2 border-[#CDEBD6] bg-white p-2 text-[#795548] transition hover:border-[#43A66F]"
          aria-label="הגדרות שחקן"
        >
          <Settings className="h-5 w-5" />
        </Link>
      </div>
    </div>
  );
}