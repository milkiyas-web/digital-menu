"use client";

import { motion } from "framer-motion";

type CartBadgeProps = {
  count: number;
};

export function CartBadge({ count }: CartBadgeProps) {
  return (
    <motion.span
      key={count}
      initial={{ scale: 0.8, opacity: 0.7 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 500, damping: 30 }}
      className="absolute -right-1 -top-1 grid h-6 min-w-6 place-items-center rounded-full border-2 border-white bg-[#d62828] px-1 text-[0.7rem] font-bold leading-none text-white"
    >
      {count}
    </motion.span>
  );
}