import { useCallback, useEffect, useState } from "react";
import { readState } from "./gameStore";

export function useGame() {
  const [state, setState] = useState({ profiles: [], activeId: null });
  const [ready, setReady] = useState(false);

  const refresh = () => {
    setState(readState());
    setReady(true);
  };

  useEffect(() => {
    refresh();
  }, []);

  return {
    ready,
    profiles: state.profiles,
    active: state.profiles.find((p) => p.id === state.activeId) ?? null,
    refresh,
  };
}