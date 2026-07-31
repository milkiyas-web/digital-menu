"use client";

import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";

import { CartBadge } from "@/components/cart/CartBadge";
import { useCartStore } from "@/stores/cart-store";

type FloatingCartProps = {
  onClick: () => void;
};

export function FloatingCart({ onClick }: FloatingCartProps) {
  const totalItems = useCartStore((state) => state.totalItems);

  return (
    <motion.button
      type="button"
      aria-label="View cart"
      whileTap={{ scale: 0.94 }}
      onClick={onClick}
      className="relative grid h-14 w-14 place-items-center rounded-full bg-[#d62828] text-white shadow-[0_16px_32px_rgba(214,40,40,0.28)] ring-4 ring-white/70"
    >
      <ShoppingBag className="h-6 w-6" />
      <CartBadge count={totalItems} />
    </motion.button>
  );
}