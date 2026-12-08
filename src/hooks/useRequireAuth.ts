"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/hooks/useSession";

/** Redirects to the login page (and back afterwards) when nobody is signed in. */
export function useRequireAuth() {
  const router = useRouter();
  const { user, ready } = useSession();

  useEffect(() => {
    if (ready && !user) {
      const next = window.location.pathname + window.location.search;
      router.replace(`/login?next=${encodeURIComponent(next)}`);
    }
  }, [ready, user, router]);

  return { user, ready };
}
