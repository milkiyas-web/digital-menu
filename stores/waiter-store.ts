import { create } from "zustand";

export type WaiterService = "water" | "bill" | "cutlery" | "other" | null;

type WaiterState = {
  selectedTable: number | null;
  selectedService: WaiterService;
  notes: string;
  setTable: (table: number | null) => void;
  setService: (service: WaiterService) => void;
  setNotes: (notes: string) => void;
  reset: () => void;
};

const initialState = {
  selectedTable: null,
  selectedService: null,
  notes: "",
};

export const useWaiterStore = create<WaiterState>((set) => ({
  ...initialState,
  setTable: (table) => set({ selectedTable: table }),
  setService: (service) => set({ selectedService: service }),
  setNotes: (notes) => set({ notes }),
  reset: () => set(initialState),
}));