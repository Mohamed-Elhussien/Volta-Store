import type { Metadata } from "next";
import CheckoutForm from "@/components/checkout/CheckoutForm";

export const metadata: Metadata = { title: "Checkout" };

export default function CheckoutPage() {
  return (
    <div className="container-page py-10 md:py-14">
      <h1 className="mb-10 font-display text-5xl font-extrabold tracking-tighter md:text-7xl">Checkout</h1>
      <CheckoutForm />
    </div>
  );
}
