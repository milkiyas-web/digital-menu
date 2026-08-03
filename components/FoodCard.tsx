"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { BadgeCheck, ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import type { MenuItemDTO } from "@/types/api";

import { useCartStore } from "@/stores/cart-store";

function formatPrice(price: number) {
  return `ETB ${price.toLocaleString("en-US")}`;
}

export function FoodCard({ food }: { food: MenuItemDTO }) {
  const addItem = useCartStore((state) => state.addItem);

  const handleAddItem = () => {
    addItem(food);
    toast.success("Added to your order", {
      description: `${food.name} has been added.`,
    });
  };

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className="group overflow-hidden rounded-[2rem] bg-white shadow-[0_18px_42px_rgba(214,40,40,0.08)] ring-1 ring-black/5"
    >
      <div className="relative aspect-[16/9] overflow-hidden bg-[#f3eadf]">
        <Image
          src={food.image ?? "https://placehold.co/600x400?text=No+Image"}
          alt={food.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />

        <div className="absolute left-3 top-3 flex items-center gap-2">
          {food.popular ? (
            <span className="inline-flex items-center rounded-full bg-[#d62828] px-3 py-1.5 text-xs font-semibold text-white shadow-[0_10px_20px_rgba(214,40,40,0.25)]">
              Popular
            </span>
          ) : null}
          {!food.available ? (
            <span className="inline-flex items-center rounded-full bg-[#1b1b1b]/80 px-3 py-1.5 text-xs font-semibold text-white">
              Unavailable
            </span>
          ) : null}
        </div>

        <div className="absolute right-3 top-3 rounded-full bg-[#f4a100] px-4 py-2 text-sm font-bold text-white shadow-[0_12px_24px_rgba(244,161,0,0.3)]">
          {formatPrice(food.price)}
        </div>
      </div>

      <div className="space-y-4 p-5">
        <div className="space-y-2">
          <h3 className="text-[1.2rem] font-bold leading-tight text-[#1b1b1b] sm:text-[1.25rem]">
            {food.name}
          </h3>
          <p className="line-clamp-2 min-h-[3rem] text-sm leading-6 text-[#686868]">
            {food.description}
          </p>
        </div>

        <button
          type="button"
          aria-label={`Add ${food.name} to order`}
          onClick={handleAddItem}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#d62828] px-4 py-3.5 text-sm font-semibold text-white shadow-[0_14px_30px_rgba(214,40,40,0.28)] transition-transform duration-200 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:bg-[#b8b8b8]"
          disabled={!food.available}
        >
          <ShoppingBag className="h-4 w-4" />
          + Add to Order
        </button>

        {food.available ? null : (
          <p className="inline-flex items-center gap-2 text-xs font-semibold text-[#9b6d00]">
            <BadgeCheck className="h-4 w-4" />
            Currently unavailable
          </p>
        )}
      </div>
    </motion.article>
  );
}