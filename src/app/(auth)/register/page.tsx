import type { Metadata } from "next";
import AuthShell from "@/components/auth/AuthShell";
import RegisterForm from "@/components/auth/RegisterForm";

export const metadata: Metadata = { title: "Create an account" };

export default function RegisterPage() {
  return (
    <AuthShell heading="Make it yours." lead="Create an account to save your cart and check out in under a minute.">
      <RegisterForm />
    </AuthShell>
  );
}
