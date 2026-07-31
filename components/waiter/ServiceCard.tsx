"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

type ServiceCardProps = {
  label: string;
  icon: LucideIcon;
  selected: boolean;
  onSelect: () => void;
};

export function ServiceCard({ label, icon: Icon, selected, onSelect }: ServiceCardProps) {
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.98 }}
      onClick={onSelect}
      aria-pressed={selected}
      aria-label={label}
      className={`flex min-h-24 flex-col items-center justify-center gap-2 rounded-[1rem] border px-4 py-4 text-center transition-colors duration-200 ${
        selected
          ? "border-[#d62828] bg-[#d62828] text-white shadow-[0_12px_26px_rgba(214,40,40,0.24)]"
          : "border-black/10 bg-white text-[#d62828] hover:border-[#d62828]/30"
      }`}
    >
      <Icon className={`h-5 w-5 ${selected ? "text-white" : "text-[#d62828]"}`} />
      <span className="text-base font-semibold">{label}</span>
    </motion.button>
  );
}