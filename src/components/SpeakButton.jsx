import { useEffect, useState } from "react";
import { Volume2 } from "lucide-react";
import { canSpeak, speak, stopSpeaking } from "@/lib/speak";

// A round button that says an English word out loud. Hidden on devices that cannot speak.
export default function SpeakButton({ word }) {
  const [speaking, setSpeaking] = useState(false);

  // Moving on to another word (or leaving the page) cuts off the one being said.
  useEffect(() => {
    setSpeaking(false);
    return stopSpeaking;
  }, [word]);

  if (!canSpeak()) return null;

  return (
    <button
      type="button"
      onClick={() => {
        setSpeaking(true);
        speak(word, { onEnd: () => setSpeaking(false) });
      }}
      aria-label={`השמיעו את המילה ${word}`}
      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 transition active:translate-y-0.5 active:shadow-none ${
        speaking
          ? "border-[#43A66F] bg-[#E9F7E8] text-[#2F7C50]"
          : "border-[#CDEBD6] bg-white text-[#43A66F] shadow-[0_4px_0_#DCEFDD]"
      }`}
    >
      <Volume2 className={`h-6 w-6 ${speaking ? "animate-pulse" : ""}`} />
    </button>
  );
}
