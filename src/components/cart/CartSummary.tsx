import { FREE_SHIPPING_THRESHOLD, TAX_RATE } from "@/lib/calculations";
import { formatPrice } from "@/lib/utils";
import type { Bill } from "@/types";

/** Bill rows (subtotal, shipping, tax, total). Shared by the cart, checkout and receipt. */
export function BillRows({ bill }: { bill: Bill }) {
  return (
    <dl className="space-y-2 text-sm">
      <div className="flex justify-between">
        <dt>Subtotal</dt>
        <dd className="tabular-nums">{formatPrice(bill.subtotal)}</dd>
      </div>
      <div className="flex justify-between">
        <dt>Delivery</dt>
        <dd className="tabular-nums">{bill.shipping === 0 ? "Free" : formatPrice(bill.shipping)}</dd>
      </div>
      <div className="flex justify-between">
        <dt>VAT ({Math.round(TAX_RATE * 100)}%)</dt>
        <dd className="tabular-nums">{formatPrice(bill.tax)}</dd>
      </div>
      <div className="flex items-baseline justify-between border-t border-ink pt-3">
        <dt className="font-display text-lg font-bold">Final total</dt>
        <dd className="font-display text-3xl font-extrabold tabular-nums">{formatPrice(bill.total)}</dd>
      </div>
    </dl>
  );
}

interface CartSummaryProps {
  bill: Bill;
  children?: React.ReactNode;
}

export default function CartSummary({ bill, children }: CartSummaryProps) {
  const remaining = FREE_SHIPPING_THRESHOLD - bill.subtotal;

  return (
    <aside aria-label="Order summary" className="bg-ink p-6 text-paper lg:sticky lg:top-24">
      <h2 className="font-display text-2xl font-extrabold tracking-tight">Order summary</h2>
      <div className="mt-5 [&_dd]:text-paper [&_dt]:text-paper [&>dl>div:last-child]:border-paper/40">
        <BillRows bill={bill} />
      </div>
      {remaining > 0 && bill.subtotal > 0 && (
        <p className="mt-5 text-sm text-paper/70">Add {formatPrice(remaining)} more and delivery is free.</p>
      )}
      {children && <div className="mt-6 space-y-3">{children}</div>}
    </aside>
  );
}
