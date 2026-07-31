import { create } from "zustand";

import type { FoodItem } from "@/lib/mock-data";

export type CartItem = FoodItem & {
  quantity: number;
};

type CartTotals = {
  totalItems: number;
  totalPrice: number;
};

type CartState = {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
  addItem: (item: FoodItem) => void;
  removeItem: (itemId: number) => void;
  increaseQuantity: (itemId: number) => void;
  decreaseQuantity: (itemId: number) => void;
  clearCart: () => void;
};

function calculateTotals(items: CartItem[]): CartTotals {
  return items.reduce(
    (totals, item) => {
      totals.totalItems += item.quantity;
      totals.totalPrice += item.quantity * item.price;
      return totals;
    },
    { totalItems: 0, totalPrice: 0 },
  );
}

function buildState(items: CartItem[]) {
  const totals = calculateTotals(items);

  return {
    items,
    totalItems: totals.totalItems,
    totalPrice: totals.totalPrice,
  };
}

export const useCartStore = create<CartState>((set) => ({
  items: [],
  totalItems: 0,
  totalPrice: 0,
  addItem: (item) =>
    set((state) => {
      const existingItem = state.items.find((cartItem) => cartItem.id === item.id);

      if (existingItem) {
        return buildState(
          state.items.map((cartItem) =>
            cartItem.id === item.id
              ? { ...cartItem, quantity: cartItem.quantity + 1 }
              : cartItem,
          ),
        );
      }

      return buildState([...state.items, { ...item, quantity: 1 }]);
    }),
  removeItem: (itemId) =>
    set((state) => buildState(state.items.filter((item) => item.id !== itemId))),
  increaseQuantity: (itemId) =>
    set((state) =>
      buildState(
        state.items.map((item) =>
          item.id === itemId ? { ...item, quantity: item.quantity + 1 } : item,
        ),
      ),
    ),
  decreaseQuantity: (itemId) =>
    set((state) => {
      const nextItems = state.items.flatMap((item) => {
        if (item.id !== itemId) {
          return [item];
        }

        if (item.quantity <= 1) {
          return [];
        }

        return [{ ...item, quantity: item.quantity - 1 }];
      });

      return buildState(nextItems);
    }),
  clearCart: () => set(buildState([])),
}));