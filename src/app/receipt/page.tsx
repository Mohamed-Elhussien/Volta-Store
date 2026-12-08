import type { Metadata } from "next";
import { Suspense } from "react";
import ReceiptView from "@/components/receipt/ReceiptView";

export const metadata: Metadata = { title: "Receipt" };

export default function ReceiptPage() {
  return (
    <div className="container-page max-w-4xl py-10 md:py-14 print:py-0">
      <h1 className="mb-8 font-display text-5xl font-extrabold tracking-tighter md:text-7xl print:hidden">Receipt</h1>
      <Suspense>
        <ReceiptView />
      </Suspense>
    </div>
  );
}
