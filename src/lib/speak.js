// Reads English words aloud with the voice built into the device's browser.

export function canSpeak() {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

// Prefer an American voice, then any English one; otherwise the browser picks from the language.
function englishVoice() {
  const voices = window.speechSynthesis.getVoices();
  return (
    voices.find((voice) => voice.lang === "en-US" && voice.localService) ??
    voices.find((voice) => voice.lang === "en-US") ??
    voices.find((voice) => voice.lang.startsWith("en")) ??
    null
  );
}

export function speak(word, { onEnd } = {}) {
  if (!canSpeak()) return;
  const synth = window.speechSynthesis;
  // Tapping again restarts the word instead of queueing it up.
  synth.cancel();
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-US";
  const voice = englishVoice();
  if (voice) utterance.voice = voice;
  // A little slower than normal speech, so a child can follow it.
  utterance.rate = 0.85;
  utterance.onend = () => onEnd?.();
  utterance.onerror = () => onEnd?.();
  synth.speak(utterance);
}

export function stopSpeaking() {
  if (canSpeak()) window.speechSynthesis.cancel();
}
