import { useState } from "react";
import { Check } from "lucide-react";
import Avatar, { AVATARS } from "@/components/Avatar";

export default function CreatePlayerForm({ onCreate, onCancel }) {
  const [name, setName] = useState("");
  const [avatar, setAvatar] = useState(AVATARS[0].id);
  const canStart = name.trim().length > 0;

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (canStart) onCreate(name, avatar);
      }}
      className="pop-in rounded-[32px] border-2 border-[#CDEBD6] bg-white/90 p-6 shadow-[0_20px_45px_-28px_rgba(67,166,111,0.7)] sm:p-8"
    >
      <h2 dir="rtl" className="font-hebrew text-2xl font-bold text-[#3A2E24]">מי משחק?</h2>
      <p dir="rtl" className="mt-1 font-hebrew text-sm text-[#795548]">
        כתבו את השם ובחרו חבר מהיער.
      </p>

      <input
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="השם שלכם"
        dir="rtl"
        maxLength={14}
        className="mt-5 w-full rounded-2xl border-2 border-[#CDEBD6] bg-[#F7FCF5] px-5 py-4 text-right font-hebrew text-xl text-[#3A2E24] outline-none transition placeholder:text-[#795548]/40 focus:border-[#43A66F] focus:bg-white"
      />

      <p dir="rtl" className="mt-6 font-hebrew text-xs font-bold text-[#43A66F]">בחרו חבר</p>
      <div className="mt-3 grid grid-cols-5 gap-2 sm:gap-3">
        {AVATARS.map((option) => {
          const selected = option.id === avatar;
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => setAvatar(option.id)}
              className={`relative rounded-2xl p-1 transition ${
                selected ? "bg-[#FFD66B] ring-2 ring-[#43A66F]" : "bg-transparent opacity-70"
              }`}
            >
              <Avatar id={option.id} size={64} className="w-full" />
              {selected ? (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#43A66F] text-white">
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
              ) : null}
            </button>
          );
        })}
      </div>

      <div className="mt-7 flex flex-col gap-2 sm:flex-row">
        <button
          type="submit"
          disabled={!canStart}
          className="flex-1 rounded-2xl bg-[#43A66F] px-6 py-4 font-hebrew text-lg font-bold text-white shadow-[0_6px_0_#2F7C50] transition active:translate-y-1 active:shadow-none disabled:cursor-not-allowed disabled:opacity-40"
        >
          מתחילים לשחק
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-2xl px-5 py-4 font-hebrew font-bold text-[#795548] transition hover:bg-[#E9F7E8]"
          >
            ביטול
          </button>
        )}
      </div>
    </form>
  );
}