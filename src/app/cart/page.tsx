import type { Metadata } from "next";
import CartContent from "@/components/cart/CartContent";

export const metadata: Metadata = { title: "Your cart" };

export default function CartPage() {
  return (
    <div className="container-page py-10 md:py-14">
      <h1 className="mb-10 font-display text-5xl font-extrabold tracking-tighter md:text-7xl">Your cart</h1>
      <CartContent />
    </div>
  );
}
