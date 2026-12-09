import { useEffect, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Check, RotateCcw, Users } from "lucide-react";
import ForestBackdrop from "@/components/ForestBackdrop";
import Avatar, { AVATARS } from "@/components/Avatar";
import { useGame } from "@/lib/useGame";
import { resetProgress, updateProfile } from "@/lib/gameStore";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [{ title: "השחקן · מילים במשחק" }],
  }),
  component: ProfilePage,
});

function ProfilePage() {
  const { ready, active, refresh } = useGame();
  const navigate = useNavigate();

  useEffect(() => {
    if (ready && !active) navigate({ to: "/" });
  }, [ready, active, navigate]);

  if (!ready || !active) return <div className="min-h-screen" />;

  return <ProfileEditor profile={active} refresh={refresh} />;
}

function ProfileEditor({ profile, refresh }) {
  const navigate = useNavigate();
  const [name, setName] = useState(profile.name);
  const [avatar, setAvatar] = useState(profile.avatar);
  const [confirmReset, setConfirmReset] = useState(false);
  const [cleared, setCleared] = useState(false);

  const save = () => {
    updateProfile(profile.id, { name: name.trim() || profile.name, avatar });
    refresh();
    navigate({ to: "/levels" });
  };

  const startFresh = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      return;
    }
    resetProgress(profile.id);
    refresh();
    setConfirmReset(false);
    setCleared(true);
  };

  return (
    <div className="relative min-h-screen">
      <ForestBackdrop />
      <main className="mx-auto w-full max-w-lg px-5 py-6">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate({ to: "/levels" })}
            aria-label="חזרה למפה"
            className="rounded-full border-2 border-[#CDEBD6] bg-white p-2 text-[#795548]"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <h1 dir="rtl" className="flex-1 text-right font-hebrew text-2xl font-bold text-[#3A2E24]">
            השחקן שלכם
          </h1>
        </div>

        <section className="mt-6 rounded-[28px] border-2 border-[#CDEBD6] bg-white/90 p-6">
          <div className="flex items-center gap-4">
            <Avatar id={avatar} size={72} />
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              maxLength={14}
              placeholder="השם שלכם"
              dir="rtl"
              className="w-full rounded-2xl border-2 border-[#CDEBD6] bg-[#F7FCF5] px-4 py-3 text-right font-hebrew text-xl text-[#3A2E24] outline-none focus:border-[#43A66F] focus:bg-white"
            />
          </div>

          <div className="mt-5 grid grid-cols-5 gap-2">
            {AVATARS.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setAvatar(option.id)}
                className={`relative rounded-2xl p-1 transition ${
                  option.id === avatar ? "bg-[#FFD66B] ring-2 ring-[#43A66F]" : "opacity-70"
                }`}
              >
                <Avatar id={option.id} size={56} className="w-full" />
                {option.id === avatar && (
                  <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#43A66F] text-white">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                )}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={save}
            className="mt-6 w-full rounded-2xl bg-[#43A66F] px-6 py-4 font-hebrew text-lg font-bold text-white shadow-[0_6px_0_#2F7C50] transition active:translate-y-1 active:shadow-none"
          >
            שמירה
          </button>
        </section>

        <section className="mt-4 space-y-3 rounded-[28px] border-2 border-[#CDEBD6] bg-white/80 p-5">
          <button
            type="button"
            onClick={() => navigate({ to: "/" })}
            dir="rtl"
            className="flex w-full items-center gap-3 rounded-2xl px-2 py-3 text-start font-hebrew text-base font-bold text-[#3A2E24]"
          >
            <Users className="h-5 w-5 text-[#43A66F]" />
            החלפת שחקן
          </button>

          <button
            type="button"
            onClick={startFresh}
            dir="rtl"
            className={`flex w-full items-center gap-3 rounded-2xl px-2 py-3 text-start font-hebrew text-base font-bold transition ${
              confirmReset ? "bg-[#FDEDEA] text-[#B4453A]" : "text-[#795548]"
            }`}
          >
            <RotateCcw className="h-5 w-5" />
            {confirmReset ? "הקישו שוב כדי למחוק את כל ההתקדמות" : "התחלה מחדש"}
          </button>

          {cleared && (
            <p dir="rtl" className="px-2 font-hebrew text-sm text-[#43A66F]">
              ההתקדמות נמחקה. היער חדש לגמרי.
            </p>
          )}
        </section>
      </main>
    </div>
  );
}