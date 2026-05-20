import type { MenuItem } from "@/types/menu.types";
import { create } from "zustand";
import { persist } from "zustand/middleware";

type CartItem = {
  menuItem: MenuItem;
  quantity: number;
  notes: string;
};

type CartState = {
  items: CartItem[];
  addItem: (menuItem: MenuItem) => void;
  removeItem: (menuItemId: string) => void;
  updateQuantity: (menuItemId: string, quantity: number) => void;
  updateNotes: (menuItemId: string, notes: string) => void;
  totalPrice: () => number;
  clearCart: () => void;
};

const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (menuItem) =>
        set((state) => {
          const existing = state.items.find(
            (item) => item.menuItem.id === menuItem.id,
          );

          if (existing) {
            return {
              items: state.items.map((item) =>
                item.menuItem.id === menuItem.id
                  ? { ...item, quantity: item.quantity + 1 }
                  : item,
              ),
            };
          }
          return {
            items: [...state.items, { menuItem, quantity: 1, notes: "" }],
          };
        }),
      removeItem: (menuItemId) =>
        set((state) => ({
          items: state.items.filter((item) => item.menuItem.id !== menuItemId),
        })),
      updateQuantity: (menuItemId, quantity) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.menuItem.id === menuItemId ? { ...item, quantity } : item,
          ),
        })),
      updateNotes: (menuItemId, notes) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.menuItem.id === menuItemId ? { ...item, notes } : item,
          ),
        })),
      totalPrice: () =>
        get().items.reduce(
          (total, item) => total + item.menuItem.price * item.quantity,
          0,
        ),
      clearCart: () => set({ items: [] }),
    }),

    { name: "noldmine-cafe-cart" },
  ),
);

export { useCartStore };
