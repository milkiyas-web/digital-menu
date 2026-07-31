"use client";

import { motion } from "framer-motion";

type OrderFooterProps = {
  onClose: () => void;
  onConfirm: () => void;
  confirmDisabled?: boolean;
};

export function OrderFooter({ onClose, onConfirm, confirmDisabled = false }: OrderFooterProps) {
  return (
    <div className="flex items-center justify-end gap-3">
      <button
        type="button"
        onClick={onClose}
        className="rounded-full bg-[#f1f1f1] px-5 py-3 text-sm font-semibold text-[#1b1b1b] transition-colors hover:bg-[#e8e8e8]"
      >
        Close
      </button>
      <motion.button
        type="button"
        whileTap={{ scale: 0.98 }}
        disabled={confirmDisabled}
        onClick={onConfirm}
        className="rounded-full bg-[#d62828] px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_24px_rgba(214,40,40,0.25)] transition-colors hover:bg-[#bd2222] disabled:cursor-not-allowed disabled:bg-[#c65d5d]"
      >
        Confirm Order
      </motion.button>
    </div>
  );
}