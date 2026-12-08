"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** false during server render and hydration, true afterwards. Avoids useEffect + useState. */
export function useIsClient(): boolean {
  return useSyncExternalStore(subscribe, () => true, () => false);
}
