"use client";

import { motion } from "framer-motion";
import { Table2 } from "lucide-react";

type TableSelectorProps = {
  value: number | null;
  onChange: (table: number) => void;
};

export function TableSelector({ value, onChange }: TableSelectorProps) {
  return (
    <div className="grid grid-cols-4 gap-3 sm:grid-cols-4">
      {Array.from({ length: 8 }, (_, index) => index + 1).map((table) => {
        const selected = value === table;

        return (
          <motion.button
            key={table}
            type="button"
            whileTap={{ scale: 0.98 }}
            onClick={() => onChange(table)}
            aria-pressed={selected}
            aria-label={`Select table ${table}`}
            className={`flex h-24 flex-col items-center justify-center gap-2 rounded-[1rem] border text-sm font-semibold transition-colors duration-200 ${
              selected
                ? "border-[#d62828] bg-[#d62828] text-white shadow-[0_12px_26px_rgba(214,40,40,0.24)]"
                : "border-black/10 bg-white text-[#d62828] hover:border-[#d62828]/30"
            }`}
          >
            <Table2 className={`h-5 w-5 ${selected ? "text-white" : "text-[#d62828]"}`} />
            <span className="text-base font-bold">{table}</span>
          </motion.button>
        );
      })}
    </div>
  );
}