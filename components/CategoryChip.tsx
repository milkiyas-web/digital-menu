"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

type CategoryChipProps = {
  icon: LucideIcon;
  label: string;
  count: number;
  active?: boolean;
  onSelect: () => void;
};

export function CategoryChip({ icon: Icon, label, count, active = false, onSelect }: CategoryChipProps) {
  return (
    <motion.button
      type="button"
      onClick={onSelect}
      whileTap={{ scale: 0.97 }}
      className={`inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold shadow-sm transition-colors duration-200 ${
        active
          ? "bg-[#3d6b35] text-white shadow-[0_14px_30px_rgba(61,107,53,0.28)]"
          : "bg-white text-[#3d3d3d] ring-1 ring-black/5 hover:bg-[#fffdf9]"
      }`}
    >
      <Icon className="h-4 w-4 shrink-0" />
      <span>{label}</span>
      <span className={`text-xs font-bold ${active ? "text-white/90" : "text-[#6c6c6c]"}`}>
        {count}
      </span>
    </motion.button>
  );
}