"use client";

import { Printer } from "lucide-react";

export default function PrintButton() {
  return (
    <button type="button" onClick={() => window.print()} className="btn btn-ink">
      <Printer size={18} aria-hidden />
      Print receipt
    </button>
  );
}
