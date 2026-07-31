"use client";

import { motion } from "framer-motion";
import { Coffee, ShoppingBag } from "lucide-react";

type OrderType = "desk" | "takeaway";

type OrderTypeSelectorProps = {
  value: OrderType;
  onChange: (value: OrderType) => void;
};

export function OrderTypeSelector({ value, onChange }: OrderTypeSelectorProps) {
  const cards: Array<{
    value: OrderType;
    label: string;
    icon: typeof Coffee;
  }> = [
    { value: "desk", label: "Desk", icon: Coffee },
    { value: "takeaway", label: "Takeaway", icon: ShoppingBag },
  ];

  return (
    <div className="grid grid-cols-2 gap-3">
      {cards.map((card) => {
        const Icon = card.icon;
        const selected = value === card.value;

        return (
          <motion.button
            key={card.value}
            type="button"
            whileTap={{ scale: 0.98 }}
            onClick={() => onChange(card.value)}
            className={`flex min-h-28 flex-col items-center justify-center gap-2 rounded-[1.25rem] border px-4 py-5 text-center transition-colors duration-200 ${
              selected
                ? "border-[#f4a100] bg-[#f4a100] text-white shadow-[0_14px_30px_rgba(244,161,0,0.22)]"
                : "border-black/10 bg-white text-[#9a9a9a] hover:border-[#d62828]/30 hover:text-[#d62828]"
            }`}
            aria-pressed={selected}
            aria-label={card.label}
          >
            <Icon className={`h-7 w-7 ${selected ? "text-white" : "text-[#d62828]"}`} />
            <span className="text-base font-semibold">{card.label}</span>
          </motion.button>
        );
      })}
    </div>
  );
}