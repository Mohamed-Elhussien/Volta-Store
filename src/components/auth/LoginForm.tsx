"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { CircleAlert, CircleCheck } from "lucide-react";
import Field from "@/components/ui/Field";
import { DEMO_ACCOUNT, loginUser } from "@/lib/auth";
import { validateLogin, type Errors, type LoginValues } from "@/lib/validation";
import { useSession } from "@/hooks/useSession";

/** Only allow redirects to pages inside this site. */
const safeNext = (value: string | null) => (value && value.startsWith("/") && !value.startsWith("//") ? value : "/");

export default function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const next = safeNext(params.get("next"));
  const justRegistered = params.get("registered") === "1";

  const { user, ready } = useSession();
  const [errors, setErrors] = useState<Errors<LoginValues>>({});
  const [formError, setFormError] = useState("");

  useEffect(() => {
    if (ready && user) router.replace(next);
  }, [ready, user, next, router]);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const values: LoginValues = {
      email: String(data.get("email") ?? "").trim(),
      password: String(data.get("password") ?? ""),
    };

    const found = validateLogin(values);
    setErrors(found);
    setFormError("");
    if (Object.keys(found).length > 0) return;

    const result = loginUser(values.email, values.password);
    if (!result.ok) setFormError(result.error);
    // On success the session event updates useSession and the effect above redirects.
  }

  const clear = (field: keyof LoginValues) => () => setErrors((prev) => ({ ...prev, [field]: undefined }));

  return (
    <>
      {justRegistered && (
        <p role="status" className="mb-6 flex items-start gap-2 border border-ink bg-volt/20 p-3 text-sm font-medium">
          <CircleCheck size={18} className="mt-0.5 shrink-0" aria-hidden />
          Account created. Sign in to start shopping.
        </p>
      )}
      {formError && (
        <p role="alert" className="mb-6 flex items-start gap-2 border border-flare bg-white p-3 text-sm font-medium text-flare">
          <CircleAlert size={18} className="mt-0.5 shrink-0" aria-hidden />
          {formError}
        </p>
      )}
      {ready && user && (
        <p role="status" className="mb-6 text-sm font-medium">
          Signed in. Taking you back...
        </p>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <Field name="email" label="Email" type="email" autoComplete="email" error={errors.email} onChange={clear("email")} />
        <Field name="password" label="Password" type="password" autoComplete="current-password" error={errors.password} onChange={clear("password")} />
        <button type="submit" className="btn btn-ink w-full py-4 text-base">
          Sign in
        </button>
      </form>

      <p className="mt-6 text-sm">
        New to Volta?{" "}
        <Link href="/register" className="font-bold underline decoration-2 underline-offset-4 hover:decoration-volt">
          Create an account
        </Link>
      </p>

      <p className="mt-8 border-t border-ink/20 pt-4 text-sm text-steel">
        Demo account: <span className="font-semibold text-ink">{DEMO_ACCOUNT.email}</span> / <span className="font-semibold text-ink">{DEMO_ACCOUNT.password}</span>
      </p>
    </>
  );
}
