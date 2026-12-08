"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CircleCheck } from "lucide-react";
import { BillRows } from "@/components/cart/CartSummary";
import PrintButton from "@/components/receipt/PrintButton";
import { getLineTotal } from "@/lib/calculations";
import { getOrder } from "@/lib/orders";
import { formatDate, formatPrice } from "@/lib/utils";
import { useRequireAuth } from "@/hooks/useRequireAuth";

export default function ReceiptView() {
  const { user, ready } = useRequireAuth();
  const id = useSearchParams().get("id");

  // localStorage is only read once the client is ready, so the server render stays empty.
  const order = useMemo(() => {
    if (!ready || !user || !id) return null;
    const found = getOrder(id);
    return found && found.userId === user.id ? found : null;
  }, [ready, user, id]);

  if (!ready || !user) {
    return <div className="h-64 animate-pulse bg-mist/60" role="status" aria-label="Loading receipt" />;
  }

  if (!order) {
    return (
      <div className="border border-ink/20 p-10">
        <h2 className="font-display text-3xl font-extrabold tracking-tighter">We could not find that receipt.</h2>
        <p className="mt-2 max-w-md text-steel">Receipts are saved in this browser for the account that placed the order.</p>
        <Link href="/products" className="btn btn-volt mt-6">
          Back to the shop
        </Link>
      </div>
    );
  }

  return (
    <div>
      <p role="status" className="mb-6 flex items-center gap-2 font-semibold print:hidden">
        <CircleCheck size={20} aria-hidden />
        Purchase confirmed. Your cart has been cleared.
      </p>

      <article aria-label={`Receipt ${order.id}`} className="border border-ink bg-white p-6 sm:p-10 print:border-0 print:p-0">
        <header className="flex flex-wrap items-start justify-between gap-6 border-b-2 border-ink pb-6">
          <div>
            <p className="flex items-baseline font-display text-3xl font-extrabold tracking-tighter">
              volta<span className="ml-0.5 inline-block h-2.5 w-2.5 bg-volt print:bg-ink" aria-hidden />
            </p>
            <p className="mt-1 text-sm text-steel">Receipt (demo store, not a tax invoice)</p>
          </div>
          <dl className="text-sm sm:text-right">
            <dt className="text-steel">Order ID</dt>
            <dd className="font-display text-xl font-extrabold tabular-nums">{order.id}</dd>
            <dt className="mt-2 text-steel">Purchase date</dt>
            <dd className="font-semibold">{formatDate(order.date)}</dd>
          </dl>
        </header>

        <section aria-labelledby="billed-to" className="mt-6">
          <h2 id="billed-to" className="font-display text-lg font-bold">Billed to</h2>
          <address className="mt-2 not-italic leading-relaxed">
            <span className="font-semibold">{order.customer.fullName}</span>
            <br />
            {order.customer.email}
            <br />
            {order.customer.phone}
            <br />
            <span className="whitespace-pre-line">{order.customer.address}</span>
          </address>
        </section>

        <div className="mt-8 overflow-x-auto">
          <table className="w-full min-w-[30rem] text-left text-sm">
            <caption className="sr-only">Purchased products</caption>
            <thead>
              <tr className="border-b border-ink">
                <th scope="col" className="py-2 pr-3 font-bold">Product</th>
                <th scope="col" className="px-3 py-2 text-right font-bold">Qty</th>
                <th scope="col" className="px-3 py-2 text-right font-bold">Unit price</th>
                <th scope="col" className="py-2 pl-3 text-right font-bold">Total</th>
              </tr>
            </thead>
            <tbody>
              {order.items.map((item) => (
                <tr key={item.id} className="border-b border-ink/15">
                  <td className="py-3 pr-3 font-semibold">{item.name}</td>
                  <td className="px-3 py-3 text-right tabular-nums">{item.quantity}</td>
                  <td className="px-3 py-3 text-right tabular-nums">{formatPrice(item.price)}</td>
                  <td className="py-3 pl-3 text-right font-semibold tabular-nums">{formatPrice(getLineTotal(item))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 ml-auto max-w-xs">
          <BillRows bill={order.bill} />
        </div>

        <p className="mt-10 border-t border-ink/20 pt-4 text-sm text-steel">Thank you for shopping with Volta.</p>
      </article>

      <div className="mt-6 flex flex-wrap items-center gap-4 print:hidden">
        <PrintButton />
        <Link href="/products" className="font-semibold underline decoration-2 underline-offset-8 hover:decoration-volt">
          Continue shopping
        </Link>
      </div>
    </div>
  );
}
