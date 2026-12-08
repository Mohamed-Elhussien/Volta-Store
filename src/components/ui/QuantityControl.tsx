import { Minus, Plus } from "lucide-react";
import { MAX_QUANTITY } from "@/lib/calculations";

interface QuantityControlProps {
  name: string;
  value: number;
  onDecrease: () => void;
  onIncrease: () => void;
  onChange: (value: number) => void;
}

export default function QuantityControl({ name, value, onDecrease, onIncrease, onChange }: QuantityControlProps) {
  const button =
    "grid h-11 w-11 place-items-center transition-colors hover:bg-ink hover:text-paper disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-ink";

  return (
    <div className="inline-flex items-center border border-ink" role="group" aria-label={`Quantity for ${name}`}>
      <button type="button" className={button} onClick={onDecrease} disabled={value <= 1} aria-label={`Decrease quantity of ${name}`}>
        <Minus size={16} aria-hidden />
      </button>
      <input
        type="text"
        inputMode="numeric"
        value={value}
        onChange={(e) => {
          if (e.target.value.trim() !== "") onChange(Number(e.target.value));
        }}
        className="h-11 w-14 bg-transparent text-center text-base font-semibold tabular-nums"
        aria-label={`Quantity of ${name}`}
      />
      <button type="button" className={button} onClick={onIncrease} disabled={value >= MAX_QUANTITY} aria-label={`Increase quantity of ${name}`}>
        <Plus size={16} aria-hidden />
      </button>
    </div>
  );
}
