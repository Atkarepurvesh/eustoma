import React, { createContext, useContext, useState, useCallback, useMemo } from "react";
import { getShippingCost, type WeightKey } from "@/data/shipping-rates";

export interface CartItem {
  id: number;
  name: string;
  composition: string;
  category: string;
  pack: string;
  packType: string;
  exportPriceUsd: number | null;
  imageUrl: string | null;
  quantity: number;
}

interface CartContextValue {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "quantity">) => void;
  removeItem: (id: number) => void;
  updateQty: (id: number, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalUsd: number;
  isInCart: (id: number) => boolean;
  // Shipping
  selectedCountry: string;
  setSelectedCountry: (code: string) => void;
  selectedWeight: WeightKey;
  setSelectedWeight: (w: WeightKey) => void;
  shippingCost: number;
  grandTotal: number;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [selectedCountry, setSelectedCountry] = useState("");
  const [selectedWeight, setSelectedWeight] = useState<WeightKey>("kg5");

  const addItem = useCallback((item: Omit<CartItem, "quantity">) => {
    setItems(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      return [...prev, { ...item, quantity: 1 }];
    });
  }, []);

  const removeItem = useCallback((id: number) => {
    setItems(prev => prev.filter(i => i.id !== id));
  }, []);

  const updateQty = useCallback((id: number, quantity: number) => {
    if (quantity <= 0) setItems(prev => prev.filter(i => i.id !== id));
    else setItems(prev => prev.map(i => i.id === id ? { ...i, quantity } : i));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
  const totalUsd = items.reduce((sum, i) => sum + (i.exportPriceUsd ?? 0) * i.quantity, 0);
  const isInCart = useCallback((id: number) => items.some(i => i.id === id), [items]);

  const shippingCost = useMemo(() => {
    if (!selectedCountry) return 0;
    return getShippingCost(selectedCountry, selectedWeight);
  }, [selectedCountry, selectedWeight]);

  const grandTotal = totalUsd + shippingCost;

  return (
    <CartContext.Provider value={{
      items, addItem, removeItem, updateQty, clearCart,
      totalItems, totalUsd, isInCart,
      selectedCountry, setSelectedCountry,
      selectedWeight, setSelectedWeight,
      shippingCost, grandTotal,
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
