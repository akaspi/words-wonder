import { useEffect, useState } from "react";
import { Volume2 } from "lucide-react";
import { canSpeak, speak, stopSpeaking } from "@/lib/speak";

// A small round button that says an English word out loud. Hidden on devices that cannot speak.
export default function SpeakButton({ word, className = "" }) {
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
      className={`flex h-10 w-10 items-center justify-center rounded-full transition active:scale-90 ${
        speaking ? "bg-[#43A66F] text-white" : "bg-[#EAF6EA] text-[#43A66F]"
      } ${className}`}
    >
      <Volume2 className={`h-5 w-5 ${speaking ? "animate-pulse" : ""}`} />
    </button>
  );
}
