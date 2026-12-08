"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BillRows } from "@/components/cart/CartSummary";
import Field from "@/components/ui/Field";
import SafeImage from "@/components/ui/SafeImage";
import { calculateBill, getLineTotal, getSubtotal } from "@/lib/calculations";
import { getCartLines, toOrderItems } from "@/lib/cart";
import { generateOrderId, saveOrder } from "@/lib/orders";
import { formatPrice } from "@/lib/utils";
import { validateCheckout, type Errors } from "@/lib/validation";
import { useRequireAuth } from "@/hooks/useRequireAuth";
import { selectItems, useCartStore } from "@/store/cart-store";
import type { CustomerInfo, Order } from "@/types";

export default function CheckoutForm() {
  const router = useRouter();
  const { user, ready } = useRequireAuth();
  const hydrated = useCartStore((s) => s.hydrated);
  const items = useCartStore(selectItems);
  const clearCart = useCartStore((s) => s.clearCart);
  const lines = useMemo(() => getCartLines(items), [items]);

  const [errors, setErrors] = useState<Errors<CustomerInfo>>({});
  const [placing, setPlacing] = useState(false);

  if (!ready || !hydrated || !user) {
    return <div className="h-64 animate-pulse bg-mist/60" role="status" aria-label="Loading checkout" />;
  }

  // The cart is cleared the moment the order is saved, so don't flash the empty state before the redirect.
  if (placing) return <p role="status" className="py-10 text-lg font-semibold">Preparing your receipt...</p>;

  if (lines.length === 0) {
    return (
      <div className="border border-ink/20 p-10">
        <h2 className="font-display text-3xl font-extrabold tracking-tighter">There is nothing to check out.</h2>
        <p className="mt-2 text-steel">Add something to your cart first.</p>
        <Link href="/products" className="btn btn-volt mt-6">
          Browse products
        </Link>
      </div>
    );
  }

  const bill = calculateBill(getSubtotal(lines));

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!user) return;

    const data = new FormData(e.currentTarget);
    const customer: CustomerInfo = {
      fullName: String(data.get("fullName") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      phone: String(data.get("phone") ?? "").trim(),
      address: String(data.get("address") ?? "").trim(),
    };

    const found = validateCheckout(customer);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const firstField = Object.keys(found)[0];
      document.getElementById(`field-${firstField}`)?.focus();
      return;
    }

    const order: Order = {
      id: generateOrderId(),
      userId: user.id,
      date: new Date().toISOString(),
      customer,
      items: toOrderItems(lines), // prices are frozen here, at the moment of purchase
      bill,
    };

    saveOrder(order);
    setPlacing(true);
    clearCart();
    router.push(`/receipt?id=${encodeURIComponent(order.id)}`);
  }

  const clear = (field: keyof CustomerInfo) => () => setErrors((prev) => ({ ...prev, [field]: undefined }));

  return (
    <div className="grid gap-12 lg:grid-cols-12">
      <form onSubmit={handleSubmit} noValidate className="space-y-6 lg:col-span-7">
        <h2 className="font-display text-2xl font-extrabold tracking-tight">Where should we send it?</h2>
        <Field name="fullName" label="Full name" autoComplete="name" defaultValue={user.name} error={errors.fullName} onChange={clear("fullName")} />
        <div className="grid gap-6 sm:grid-cols-2">
          <Field name="email" label="Email" type="email" autoComplete="email" defaultValue={user.email} error={errors.email} onChange={clear("email")} />
          <Field name="phone" label="Phone number" type="tel" autoComplete="tel" placeholder="+20 100 000 0000" error={errors.phone} onChange={clear("phone")} />
        </div>
        <Field
          name="address"
          label="Delivery address"
          multiline
          autoComplete="street-address"
          placeholder="Street, building, city"
          error={errors.address}
          onChange={clear("address")}
        />
        <button type="submit" className="btn btn-volt w-full py-4 text-base sm:w-auto sm:px-12">
          Confirm purchase
        </button>
        <p className="text-sm text-steel">This is a demo store. No payment is taken.</p>
      </form>

      <aside aria-label="Order summary" className="lg:col-span-5">
        <div className="border border-ink p-6 lg:sticky lg:top-24">
          <h2 className="font-display text-2xl font-extrabold tracking-tight">Your order</h2>
          <ul className="mt-5 divide-y divide-ink/15">
            {lines.map(({ product, quantity }) => (
              <li key={product.id} className="flex items-center gap-4 py-3">
                <div className="relative h-16 w-16 shrink-0 bg-mist">
                  <SafeImage src={product.image} alt="" fill sizes="64px" className="object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold">{product.name}</p>
                  <p className="text-sm tabular-nums text-steel">Qty {quantity}</p>
                </div>
                <p className="font-semibold tabular-nums">{formatPrice(getLineTotal({ price: product.price, quantity }))}</p>
              </li>
            ))}
          </ul>
          <div className="mt-4 border-t border-ink/15 pt-4">
            <BillRows bill={bill} />
          </div>
        </div>
      </aside>
    </div>
  );
}
