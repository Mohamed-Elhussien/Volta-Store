import type { Metadata } from "next";
import { Suspense } from "react";
import AuthShell from "@/components/auth/AuthShell";
import LoginForm from "@/components/auth/LoginForm";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <AuthShell heading="Welcome back." lead="Sign in to check out and see your receipts.">
      <Suspense>
        <LoginForm />
      </Suspense>
    </AuthShell>
  );
}
