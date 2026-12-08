"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut, User } from "lucide-react";
import { logoutUser } from "@/lib/auth";
import { useSession } from "@/hooks/useSession";

export default function AccountMenu() {
  const router = useRouter();
  const { user, ready } = useSession();

  if (!ready) return <div className="h-11 w-11" aria-hidden />;

  if (!user) {
    return (
      <Link href="/login" className="flex h-11 items-center gap-2 px-3 text-sm font-semibold hover:bg-ink hover:text-paper">
        <User size={20} aria-hidden />
        <span className="hidden sm:inline">Sign in</span>
      </Link>
    );
  }

  return (
    <div className="flex items-center">
      <span className="hidden max-w-[9rem] truncate px-2 text-sm font-semibold lg:inline">{user.name}</span>
      <button
        type="button"
        onClick={() => {
          logoutUser();
          router.push("/");
        }}
        className="grid h-11 w-11 place-items-center hover:bg-ink hover:text-paper"
        aria-label={`Log out ${user.name}`}
      >
        <LogOut size={20} aria-hidden />
      </button>
    </div>
  );
}
