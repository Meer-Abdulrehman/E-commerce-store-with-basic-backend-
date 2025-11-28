import React, { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "./AuthContext";
import httpClient from "../services/httpClient";

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    try {
      const raw = localStorage.getItem("cart");
      return raw ? JSON.parse(raw) : [];
    } catch (err) {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("cart", JSON.stringify(cart));
    } catch (err) {
      // ignore
    }
  }, [cart]);

  const { user, token } = useAuth();

  // Sync cart to server for authenticated users
  useEffect(() => {
    const sync = async () => {
      if (!user || !token) return;
      try {
        await httpClient(`/users/${user._id}/cart`, {
          method: "PUT",
          body: { cart },
          token,
        });
      } catch (err) {
        // don't block UI on sync errors; log for now
        // eslint-disable-next-line no-console
        console.error("Cart sync failed:", err.message || err);
      }
    };

    // fire-and-forget
    sync();
  }, [cart, user, token]);

  const addToCart = (product, quantity = 1) => {
    setCart((prev) => {
      const priceNum =
        typeof product.price === "number"
          ? product.price
          : parseFloat(String(product.price).replace(/[^0-9.]/g, "")) || 0;

      const existing = prev.find((p) => p.id === product.id);
      if (existing) {
        return prev.map((p) =>
          p.id === product.id
            ? { ...p, quantity: (p.quantity || 0) + quantity }
            : p
        );
      }

      // store numeric unit price as `unitPrice` and keep original price string
      const item = {
        id: product.id,
        name: product.name,
        image: product.image,
        unitPrice: priceNum,
        price: product.price,
        quantity,
      };

      return [...prev, item];
    });
  };

  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((p) => p.id !== productId));
  };

  const updateQuantity = (productId, quantity) => {
    setCart((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, quantity } : p))
    );
  };

  const clearCart = () => setCart([]);

  const totalItems = cart.reduce((s, p) => s + (p.quantity || 0), 0);
  const totalPrice = cart.reduce(
    (s, p) => s + (p.quantity || 0) * (p.unitPrice || 0),
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
};

export default CartContext;
