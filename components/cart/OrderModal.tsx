"use client";

import { useMemo, useState } from "react";
import { ShoppingBag } from "lucide-react";
import { toast } from "sonner";

import { ModalShell } from "@/components/ModalShell";
import { OrderFooter } from "@/components/cart/OrderFooter";
import { OrderItem } from "@/components/cart/OrderItem";
import { OrderTypeSelector } from "@/components/cart/OrderTypeSelector";
import { useCartStore } from "@/stores/cart-store";

type OrderModalProps = {
  open: boolean;
  onClose: () => void;
};

function formatPrice(price: number) {
  return `ETB ${price.toLocaleString("en-US")}`;
}

export function OrderModal({ open, onClose }: OrderModalProps) {
  const items = useCartStore((state) => state.items);
  const totalPrice = useCartStore((state) => state.totalPrice);
  const totalItems = useCartStore((state) => state.totalItems);
  const clearCart = useCartStore((state) => state.clearCart);
  const [orderType, setOrderType] = useState<"desk" | "takeaway">("desk");
  const [notes, setNotes] = useState("");

  const totalLabel = useMemo(() => formatPrice(totalPrice), [totalPrice]);

  const handleConfirm = () => {
    if (!items.length) {
      return;
    }

    toast.success("Order confirmed", {
      description: `${totalItems} items sent as ${orderType === "desk" ? "desk" : "takeaway"} order.`,
    });
    clearCart();
    setNotes("");
    onClose();
  };

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="Your Selection"
      maxWidthClassName="max-w-2xl"
      footer={
        items.length ? (
          <OrderFooter onClose={onClose} onConfirm={handleConfirm} confirmDisabled={!items.length} />
        ) : undefined
      }
    >
      {items.length ? (
        <div className="space-y-6">
          <ul className="divide-y divide-black/5">
            {items.map((item) => (
              <OrderItem key={item.id} item={item} />
            ))}
          </ul>

          <div className="flex items-center justify-between border-t border-[#f2c7c7] pt-5">
            <span className="text-2xl font-bold text-[#d62828]">Total</span>
            <span className="text-2xl font-bold text-[#f4a100]">{totalLabel}</span>
          </div>

          <div className="space-y-2">
            <label htmlFor="order-notes" className="text-sm font-medium text-[#666]">
              additional notes (Optional)
            </label>
            <textarea
              id="order-notes"
              value={notes}
              onChange={(event) => setNotes(event.target.value.slice(0, 120))}
              placeholder="No mayonnaise, extra spicy..."
              maxLength={120}
              rows={3}
              className="w-full rounded-[1rem] border border-black/10 px-4 py-3 text-sm text-[#1b1b1b] outline-none transition-colors placeholder:text-[#7a7a7a] focus:border-[#d62828]/40"
            />
          </div>

          <div className="space-y-3">
            <p className="text-sm font-medium text-[#666]">
              How would you like to receive your order?
            </p>
            <OrderTypeSelector value={orderType} onChange={setOrderType} />
          </div>
        </div>
      ) : (
        <div className="flex min-h-[24rem] flex-col items-center justify-center gap-5 text-center">
          <div className="grid h-20 w-20 place-items-center rounded-full bg-[#fff3de] text-[#f4a100] shadow-inner">
            <ShoppingBag className="h-10 w-10" />
          </div>
          <div className="space-y-2">
            <p className="text-2xl font-bold text-[#1b1b1b]">Your order is empty.</p>
            <p className="text-sm text-[#666]">Add a few dishes from the menu to start your order.</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-[#d62828] px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_24px_rgba(214,40,40,0.25)]"
          >
            Browse Menu
          </button>
        </div>
      )}
    </ModalShell>
  );
}