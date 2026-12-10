import { useState } from "react";
import { Star, Plus, Trash2 } from "lucide-react";
import Avatar from "@/components/Avatar";
import { countStars } from "@/lib/gameStore";

export default function PlayerCard({ profile, onSelect, onRemove }) {
  const [confirming, setConfirming] = useState(false);

  return (
    <div className="relative h-full w-full">
      <button
        type="button"
        onClick={onSelect}
        className="pop-in flex h-full w-full flex-col items-center gap-2 rounded-[28px] border-2 border-[#CDEBD6] bg-white/85 p-5 shadow-[0_8px_0_#DCEFDD] transition active:translate-y-1 active:shadow-none"
      >
        <Avatar id={profile.avatar} size={84} />
        <span dir="rtl" className="font-hebrew text-lg font-bold text-[#3A2E24]">{profile.name}</span>
        <span className="flex items-center gap-1 text-sm font-bold text-[#795548]">
          <Star className="h-4 w-4 fill-[#FFD66B] text-[#E0AE28]" />
          {countStars(profile)}
        </span>
      </button>

      {onRemove && !confirming && (
        <button
          type="button"
          onClick={() => setConfirming(true)}
          aria-label={`הסרת ${profile.name}`}
          className="absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full border border-[#CDEBD6] bg-white text-[#795548] transition hover:border-[#E4776B] hover:bg-[#FDEDEA] hover:text-[#B4453A] active:scale-95"
        >
          <Trash2 className="h-4 w-4" strokeWidth={2.5} />
        </button>
      )}

      {confirming && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-[28px] border-2 border-[#E2BDB8] bg-white/95 p-3 text-center">
          <p dir="rtl" className="font-hebrew text-sm font-bold text-[#3A2E24]">
            להסיר את {profile.name}?
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                setConfirming(false);
                onRemove();
              }}
              className="rounded-full bg-[#E4776B] px-4 py-2 font-hebrew text-sm font-bold text-white shadow-[0_3px_0_#B4453A] transition active:translate-y-0.5 active:shadow-none"
            >
              הסרה
            </button>
            <button
              type="button"
              onClick={() => setConfirming(false)}
              className="rounded-full border-2 border-[#CDEBD6] bg-white px-4 py-2 font-hebrew text-sm font-bold text-[#795548]"
            >
              השארה
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export function NewPlayerCard({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full flex-col items-center justify-center gap-2 rounded-[28px] border-2 border-dashed border-[#43A66F]/40 bg-white/40 p-5 text-[#43A66F] transition active:scale-95"
    >
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#43A66F]/12">
        <Plus className="h-8 w-8" />
      </span>
      <span dir="rtl" className="font-hebrew text-base font-bold">שחקן חדש</span>
    </button>
  );
}