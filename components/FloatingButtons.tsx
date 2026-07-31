"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

import { FloatingCart } from "@/components/cart/FloatingCart";
import { OrderModal } from "@/components/cart/OrderModal";
import { FloatingBell } from "@/components/waiter/FloatingBell";
import { WaiterModal } from "@/components/waiter/WaiterModal";

export function FloatingButtons() {
  const [cartOpen, setCartOpen] = useState(false);
  const [waiterOpen, setWaiterOpen] = useState(false);

  return (
    <>
      <div className="fixed right-4 top-1/2 z-40 flex -translate-y-1/2 flex-col gap-3 sm:right-6">
        <FloatingBell onClick={() => setWaiterOpen(true)} />
        <FloatingCart onClick={() => setCartOpen(true)} />
      </div>

      <motion.button
        type="button"
        aria-label="Leave a review"
        whileTap={{ scale: 0.97 }}
        className="fixed bottom-24 left-4 z-40 inline-flex items-center gap-2 rounded-full bg-[#d62828] px-4 py-4 text-sm font-bold text-white shadow-[0_18px_40px_rgba(214,40,40,0.32)] ring-4 ring-white/70 sm:left-6"
      >
        <Star className="h-5 w-5 fill-current text-[#f4a100]" />
        Review Us
      </motion.button>

      <OrderModal open={cartOpen} onClose={() => setCartOpen(false)} />
      <WaiterModal open={waiterOpen} onClose={() => setWaiterOpen(false)} />
    </>
  );
}