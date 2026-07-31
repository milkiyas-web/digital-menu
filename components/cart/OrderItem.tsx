"use client";

import { Minus, Plus, Trash2 } from "lucide-react";

import type { CartItem } from "@/stores/cart-store";
import { useCartStore } from "@/stores/cart-store";

function formatPrice(price: number) {
  return `ETB ${price.toLocaleString("en-US")}`;
}

type OrderItemProps = {
  item: CartItem;
};

export function OrderItem({ item }: OrderItemProps) {
  const increaseQuantity = useCartStore((state) => state.increaseQuantity);
  const decreaseQuantity = useCartStore((state) => state.decreaseQuantity);
  const removeItem = useCartStore((state) => state.removeItem);

  return (
    <li className="border-b border-black/5 py-4 last:border-b-0">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 space-y-1">
          <p className="text-base font-semibold text-[#1b1b1b]">{item.name}</p>
          <p className="text-sm font-medium text-[#f4a100]">
            {item.quantity} x {formatPrice(item.price)}
          </p>
          <p className="text-sm font-semibold text-[#d62828]">{formatPrice(item.price * item.quantity)}</p>
        </div>

        <button
          type="button"
          aria-label={`Remove ${item.name}`}
          onClick={() => removeItem(item.id)}
          className="rounded-full p-2 text-[#d62828] transition-colors hover:bg-[#d62828]/10"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#f6f6f6] px-2 py-1">
        <button
          type="button"
          aria-label={`Decrease ${item.name}`}
          onClick={() => decreaseQuantity(item.id)}
          className="grid h-8 w-8 place-items-center rounded-full bg-white text-[#d62828] shadow-sm transition-colors hover:bg-[#fff4f4]"
        >
          <Minus className="h-4 w-4" />
        </button>
        <span className="min-w-8 text-center text-sm font-bold text-[#1b1b1b]">{item.quantity}</span>
        <button
          type="button"
          aria-label={`Increase ${item.name}`}
          onClick={() => increaseQuantity(item.id)}
          className="grid h-8 w-8 place-items-center rounded-full bg-white text-[#d62828] shadow-sm transition-colors hover:bg-[#fff4f4]"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>
    </li>
  );
}