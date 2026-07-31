"use client";

import { motion } from "framer-motion";
import { Bell } from "lucide-react";

type FloatingBellProps = {
  onClick: () => void;
};

export function FloatingBell({ onClick }: FloatingBellProps) {
  return (
    <motion.button
      type="button"
      aria-label="Call waiter"
      whileTap={{ scale: 0.94 }}
      onClick={onClick}
      className="grid h-14 w-14 place-items-center rounded-full bg-[#d62828] text-white shadow-[0_16px_32px_rgba(214,40,40,0.28)] ring-4 ring-white/70"
    >
      <Bell className="h-6 w-6" />
    </motion.button>
  );
}