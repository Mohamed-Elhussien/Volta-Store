"use client";

import { useMemo, useSyncExternalStore } from "react";
import { getSessionSnapshot, parseSession, subscribeSession } from "@/lib/auth";
import { useIsClient } from "@/hooks/useIsClient";
import type { SessionUser } from "@/types";

/** `ready` is false until the browser session has been read, so pages don't redirect too early. */
export function useSession(): { user: SessionUser | null; ready: boolean } {
  const raw = useSyncExternalStore(subscribeSession, getSessionSnapshot, () => null);
  const ready = useIsClient();
  const user = useMemo(() => parseSession(raw), [raw]);
  return { user, ready };
}
