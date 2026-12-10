import { useEffect, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Sprout } from "lucide-react";
import ForestBackdrop from "@/components/ForestBackdrop";
import PlayerCard, { NewPlayerCard } from "@/components/PlayerCard";
import CreatePlayerForm from "@/components/CreatePlayerForm";
import { useGame } from "@/lib/useGame";
import { createProfile, removeProfile, setActiveProfile } from "@/lib/gameStore";

export const Route = createFileRoute("/")({
  validateSearch: (search) => ({ pick: search.pick ? 1 : undefined }),
  head: () => ({
    meta: [
      { title: "מילים במשחק" },
      {
        name: "description",
        content: "משחק לימוד מילים בעברית בתוך יער קסום.",
      },
    ],
  }),
  component: HomePage,
});

// Two cards per row on a phone, three on anything wider.
const CARD_SLOT = "flex w-[calc(50%-0.5rem)] sm:w-[calc(33.333%-0.667rem)]";

function HomePage() {
  const { pick } = Route.useSearch();
  const { ready, profiles, refresh } = useGame();
  const navigate = useNavigate();
  const [creating, setCreating] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [keepPicker, setKeepPicker] = useState(false);

  // Removing a player keeps the picker open instead of jumping into the game.
  const handleRemove = (id) => {
    setKeepPicker(true);
    removeProfile(id);
    refresh();
  };

  const start = (id) => {
    setLeaving(true);
    setActiveProfile(id);
    refresh();
    navigate({ to: "/levels" });
  };

  const handleCreate = (name, avatar) => {
    setLeaving(true);
    createProfile(name, avatar);
    refresh();
    navigate({ to: "/levels" });
  };

  // A single player on this device goes straight into the forest;
  // the picker only appears when Home was tapped on the path, or when
  // there is more than one player to choose from.
  const soloStart =
    ready && !leaving && !pick && !creating && !keepPicker && profiles.length === 1;

  useEffect(() => {
    if (!soloStart) return;
    setActiveProfile(profiles[0].id);
    navigate({ to: "/levels", replace: true });
  }, [soloStart]);

  if (!ready || leaving || soloStart) return <div className="min-h-[100dvh]" />;

  const showForm = creating || profiles.length === 0;

  return (
    <div className="relative min-h-[100dvh]">
      <ForestBackdrop />
      <main className="mx-auto flex min-h-[100dvh] w-full max-w-2xl flex-col px-5 py-5">
        <div className="m-auto w-full">
          <header className="mb-6 text-center">
            <span
              dir="rtl"
              className="inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-1.5 font-hebrew text-[12px] font-bold text-[#43A66F]"
            >
              <Sprout className="h-4 w-4" />
              הרפתקת מילים ביער
            </span>
            <h1 dir="rtl" className="mt-3 font-hebrew text-4xl font-bold text-[#3A2E24] sm:text-5xl">
              מילים במשחק
            </h1>
            {showForm ? (
              <p dir="rtl" className="mx-auto mt-2 max-w-sm font-hebrew text-[15px] text-[#795548]">
                הרפתקה קטנה ביער ללימוד מילים בעברית.
              </p>
            ) : (
              <p dir="rtl" className="mx-auto mt-2 max-w-sm font-hebrew text-[15px] text-[#795548]">
                מי משחק היום? בחרו את התמונה שלכם והמשיכו.
              </p>
            )}
          </header>

          {showForm ? (
            <CreatePlayerForm
              onCreate={handleCreate}
              onCancel={profiles.length > 0 ? () => setCreating(false) : null}
            />
          ) : (
            // Right to left, so players start on the right and "new player" ends the row on the left.
            <div dir="rtl" className="flex flex-wrap justify-center gap-4">
              {profiles.map((profile) => (
                <div key={profile.id} className={CARD_SLOT}>
                  <PlayerCard
                    profile={profile}
                    onSelect={() => start(profile.id)}
                    onRemove={() => handleRemove(profile.id)}
                  />
                </div>
              ))}
              <div className={CARD_SLOT}>
                <NewPlayerCard onClick={() => setCreating(true)} />
              </div>
            </div>
          )}

          <p dir="rtl" className="mt-6 text-center font-hebrew text-xs text-[#795548]/70">
            נשמר רק במכשיר הזה · עובד גם בלי אינטרנט
          </p>
        </div>
      </main>
    </div>
  );
}