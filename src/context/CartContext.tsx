import { createContext, useContext, useState, useMemo } from "react";
import type { ReactNode } from "react";
import type { CartItem, CartContextType, Product } from "../types";

const CartContext = createContext<CartContextType | null>(null);

// Simulasi delay API call
const fakeApiDelay = (ms = 700) =>
  new Promise((resolve) => setTimeout(resolve, ms));

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loadingIds, setLoadingIds] = useState<number[]>([]);

  const addLoading = (id: number) =>
    setLoadingIds((prev) => [...prev, id]);

  const removeLoading = (id: number) =>
    setLoadingIds((prev) => prev.filter((i) => i !== id));

  // ADD TO CART - optimistic update
  const addToCart = async (product: Product) => {
    // Optimistic: langsung update UI
    setCartItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [...prev, { product, quantity: 1 }];
    });

    addLoading(product.id);
    await fakeApiDelay();
    removeLoading(product.id);
  };

  // UPDATE QUANTITY - optimistic update
  const updateQuantity = async (productId: number, quantity: number) => {
    if (quantity < 1) return;

    // Optimistic: langsung update quantity
    setCartItems((prev) =>
      prev.map((i) =>
        i.product.id === productId ? { ...i, quantity } : i
      )
    );

    addLoading(productId);
    await fakeApiDelay(500);
    removeLoading(productId);
  };

  // REMOVE ITEM - optimistic update
  const removeItem = async (productId: number) => {
    // Simpan backup untuk rollback jika perlu
    // const backup = cartItems.find((i) => i.product.id === productId);

    // Optimistic: langsung hapus dari cart
    setCartItems((prev) => prev.filter((i) => i.product.id !== productId));

    addLoading(productId);
    await fakeApiDelay();
    removeLoading(productId);

    // Jika API gagal, rollback:
    // setCartItems((prev) => [...prev, backup!]);
  };

  // Computed values dengan useMemo agar tidak hitung ulang tiap render
  const totalPrice = useMemo(
    () => cartItems.reduce((sum, i) => sum + i.product.price * i.quantity, 0),
    [cartItems]
  );

  const totalItems = useMemo(
    () => cartItems.reduce((sum, i) => sum + i.quantity, 0),
    [cartItems]
  );

  return (
    <CartContext.Provider
      value={{ cartItems, loadingIds, addToCart, updateQuantity, removeItem, totalPrice, totalItems }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextType {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart harus dalam CartProvider");
  return ctx;
}
