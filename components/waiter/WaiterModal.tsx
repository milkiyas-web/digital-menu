"use client";

import { useMemo } from "react";
import { Coffee, FileText, MessageCircle, Scissors } from "lucide-react";
import { toast } from "sonner";

import { ModalShell } from "@/components/ModalShell";
import { ServiceCard } from "@/components/waiter/ServiceCard";
import { TableSelector } from "@/components/waiter/TableSelector";
import { type WaiterService, useWaiterStore } from "@/stores/waiter-store";

type WaiterModalProps = {
  open: boolean;
  onClose: () => void;
};

const services: Array<{
  value: Exclude<WaiterService, null>;
  label: string;
  icon: typeof Coffee;
}> = [
  { value: "water", label: "Water", icon: Coffee },
  { value: "bill", label: "Bill", icon: FileText },
  { value: "cutlery", label: "Cutlery", icon: Scissors },
  { value: "other", label: "Other", icon: MessageCircle },
];

export function WaiterModal({ open, onClose }: WaiterModalProps) {
  const selectedTable = useWaiterStore((state) => state.selectedTable);
  const selectedService = useWaiterStore((state) => state.selectedService);
  const notes = useWaiterStore((state) => state.notes);
  const setTable = useWaiterStore((state) => state.setTable);
  const setService = useWaiterStore((state) => state.setService);
  const setNotes = useWaiterStore((state) => state.setNotes);
  const reset = useWaiterStore((state) => state.reset);

  const serviceLabel = useMemo(() => {
    const foundService = services.find((service) => service.value === selectedService);
    return foundService?.label ?? "";
  }, [selectedService]);

  const handleCallWaiter = () => {
    if (!selectedTable || !selectedService) {
      return;
    }

    toast.success("Waiter has been notified.", {
      description: `Table ${selectedTable} requested ${serviceLabel}.`,
    });
    reset();
    onClose();
  };

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="Call a Waiter"
      maxWidthClassName="max-w-xl"
      footer={
        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-[#f1f1f1] px-5 py-3 text-sm font-semibold text-[#1b1b1b] transition-colors hover:bg-[#e8e8e8]"
          >
            Close
          </button>
          <button
            type="button"
            onClick={handleCallWaiter}
            disabled={!selectedTable || !selectedService}
            className="rounded-full bg-[#d62828] px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_24px_rgba(214,40,40,0.25)] transition-colors hover:bg-[#bd2222] disabled:cursor-not-allowed disabled:bg-[#c65d5d]"
          >
            Call Waiter
          </button>
        </div>
      }
    >
      <div className="space-y-6">
        <div className="space-y-3">
          <p className="text-sm font-medium text-[#666]">Select Your Table</p>
          <TableSelector value={selectedTable} onChange={setTable} />
        </div>

        <div className="space-y-3">
          <p className="text-sm font-medium text-[#666]">What do you need?</p>
          <div className="grid grid-cols-2 gap-3">
            {services.map((service) => (
              <ServiceCard
                key={service.value}
                label={service.label}
                icon={service.icon}
                selected={selectedService === service.value}
                onSelect={() => setService(service.value)}
              />
            ))}
          </div>
        </div>

        {selectedService === "other" ? (
          <div className="space-y-2">
            <label htmlFor="waiter-notes" className="text-sm font-medium text-[#666]">
              Additional request
            </label>
            <textarea
              id="waiter-notes"
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder="Describe your request..."
              rows={4}
              className="w-full rounded-[1rem] border border-black/10 px-4 py-3 text-sm text-[#1b1b1b] outline-none transition-colors placeholder:text-[#7a7a7a] focus:border-[#d62828]/40"
            />
          </div>
        ) : null}
      </div>
    </ModalShell>
  );
}