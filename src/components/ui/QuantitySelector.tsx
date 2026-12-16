"use client";

import { Minus, Plus } from "lucide-react";

type QuantitySelectorProps = {
  quantity: number;
  max: number;
  onChange: (quantity: number) => void;
};

export default function QuantitySelector({
  quantity,
  max,
  onChange
}: QuantitySelectorProps) {
  return (
    <div className="inline-flex items-center
                    overflow-hidden rounded-lg border">

      <button
        type="button"
        aria-label="Decrease quantity"
        disabled={quantity <= 1 || max === 0}
        onClick={() => onChange(quantity - 1)}
        className="p-3 hover:bg-neutral-100
                   disabled:opacity-30"
      >
        <Minus size={18} />
      </button>

      <span className="min-w-12 text-center font-medium">
        {quantity}
      </span>

      <button
        type="button"
        aria-label="Increase quantity"
        disabled={quantity >= max}
        onClick={() => onChange(quantity + 1)}
        className="p-3 hover:bg-neutral-100
                   disabled:opacity-30"
      >
        <Plus size={18} />
      </button>

    </div>
  );
}