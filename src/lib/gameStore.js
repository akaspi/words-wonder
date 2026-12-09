const KEY = "malim-bayaar:v1";

const VOCAB_VERSION = "grade3-v3";

const emptyState = () => ({ profiles: [], activeId: null, vocab: VOCAB_VERSION });

export function readState() {
  if (typeof window === "undefined") return emptyState();
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return emptyState();
    const parsed = JSON.parse(raw);
    let profiles = Array.isArray(parsed.profiles) ? parsed.profiles : [];
    if (parsed.vocab !== VOCAB_VERSION) {
      // New word list: old per-level progress no longer matches, so start it fresh.
      profiles = profiles.map((p) => ({ ...p, levels: {} }));
    }
    return { profiles, activeId: parsed.activeId ?? null, vocab: VOCAB_VERSION };
  } catch (error) {
    return emptyState();
  }
}

function writeState(state) {
  window.localStorage.setItem(KEY, JSON.stringify(state));
}

export function createProfile(name, avatar) {
  const state = readState();
  const profile = {
    id: `p${Date.now().toString(36)}${Math.floor(Math.random() * 999)}`,
    name: name.trim(),
    avatar,
    levels: {},
  };
  state.profiles.push(profile);
  state.activeId = profile.id;
  writeState(state);
  return profile;
}

export function updateProfile(id, patch) {
  const state = readState();
  state.profiles = state.profiles.map((p) => (p.id === id ? { ...p, ...patch } : p));
  writeState(state);
}

export function removeProfile(id) {
  const state = readState();
  state.profiles = state.profiles.filter((p) => p.id !== id);
  if (state.activeId === id) state.activeId = state.profiles[0]?.id ?? null;
  writeState(state);
}

export function setActiveProfile(id) {
  const state = readState();
  state.activeId = id;
  writeState(state);
}

// Keeps the round in progress, so leaving a level and coming back resumes it.
export function saveLevelSession(profileId, levelId, { order, results, missed, remaining }) {
  const state = readState();
  const profile = state.profiles.find((p) => p.id === profileId);
  if (!profile) return;
  const levels = profile.levels ?? {};
  const previous = levels[levelId] ?? { stars: 0, best: 0, plays: 0 };
  levels[levelId] = {
    ...previous,
    order,
    results,
    session: { remaining, missed },
  };
  profile.levels = levels;
  writeState(state);
}

export function finishLevel(profileId, levelId, { stars, firstTry, total, order, results }) {
  const state = readState();
  const profile = state.profiles.find((p) => p.id === profileId);
  if (!profile) return;
  const levels = profile.levels ?? {};
  const previous = levels[levelId] ?? { stars: 0, best: 0, plays: 0 };
  levels[levelId] = {
    stars: Math.max(previous.stars ?? 0, stars),
    best: Math.max(previous.best ?? 0, firstTry),
    total,
    order,
    results,
    plays: (previous.plays ?? 0) + 1,
  };
  profile.levels = levels;
  writeState(state);
}

export function resetProgress(profileId) {
  updateProfile(profileId, { levels: {} });
}

// The first level is always open; every other one opens once the one before it is finished.
export function isLevelUnlocked(profile, levelId) {
  if (Number(levelId) <= 1) return true;
  const previous = profile?.levels?.[Number(levelId) - 1];
  return (previous?.stars ?? 0) > 0;
}

export function countStars(profile) {
  return Object.values(profile.levels ?? {}).reduce((sum, l) => sum + (l.stars ?? 0), 0);
}