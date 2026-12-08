"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CircleAlert } from "lucide-react";
import Field from "@/components/ui/Field";
import { registerUser } from "@/lib/auth";
import { validateRegister, type Errors, type RegisterValues } from "@/lib/validation";

export default function RegisterForm() {
  const router = useRouter();
  const [errors, setErrors] = useState<Errors<RegisterValues>>({});
  const [formError, setFormError] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const values: RegisterValues = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? "").trim(),
      password: String(data.get("password") ?? ""),
      confirmPassword: String(data.get("confirmPassword") ?? ""),
    };

    const found = validateRegister(values);
    setErrors(found);
    setFormError("");
    if (Object.keys(found).length > 0) return;

    const result = registerUser(values);
    if (!result.ok) {
      setFormError(result.error);
      return;
    }
    router.push("/login?registered=1");
  }

  const clear = (field: keyof RegisterValues) => () => setErrors((prev) => ({ ...prev, [field]: undefined }));

  return (
    <>
      {formError && (
        <p role="alert" className="mb-6 flex items-start gap-2 border border-flare bg-white p-3 text-sm font-medium text-flare">
          <CircleAlert size={18} className="mt-0.5 shrink-0" aria-hidden />
          {formError}
        </p>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <Field name="name" label="Full name" autoComplete="name" error={errors.name} onChange={clear("name")} />
        <Field name="email" label="Email" type="email" autoComplete="email" error={errors.email} onChange={clear("email")} />
        <Field
          name="password"
          label="Password"
          type="password"
          autoComplete="new-password"
          hint="At least 8 characters, with a letter and a number."
          error={errors.password}
          onChange={clear("password")}
        />
        <Field
          name="confirmPassword"
          label="Confirm password"
          type="password"
          autoComplete="new-password"
          error={errors.confirmPassword}
          onChange={clear("confirmPassword")}
        />
        <button type="submit" className="btn btn-ink w-full py-4 text-base">
          Create account
        </button>
      </form>

      <p className="mt-6 text-sm">
        Already have an account?{" "}
        <Link href="/login" className="font-bold underline decoration-2 underline-offset-4 hover:decoration-volt">
          Sign in
        </Link>
      </p>
    </>
  );
}
