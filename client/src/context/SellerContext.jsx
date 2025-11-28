import { createContext, useContext, useState, useCallback } from "react";
import httpClient from "../services/httpClient";
import { useAuth } from "./AuthContext";

const SellerContext = createContext(null);

export const SellerProvider = ({ children }) => {
  const { token, setUserProfile } = useAuth();
  const [seller, setSeller] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchSeller = useCallback(
    async (sellerId) => {
      setLoading(true);
      try {
        const data = await httpClient(`/users/${sellerId}/seller-dashboard`, {
          method: "GET",
          token,
        });
        setSeller(data.seller || null);
        return data.seller;
      } finally {
        setLoading(false);
      }
    },
    [token]
  );

  const addSale = useCallback(
    async (sellerId, payload = { quantity: 1 }) => {
      const data = await httpClient(`/users/${sellerId}/sale`, {
        method: "POST",
        body: payload,
        token,
      });
      setSeller(data.seller || null);
      return data.seller;
    },
    [token]
  );

  const becomeSeller = useCallback(
    async (sellerId, payload = {}) => {
      const data = await httpClient(`/users/${sellerId}/become-seller`, {
        method: "POST",
        body: payload,
        token,
      });
      // update seller state
      setSeller(data.seller || null);
      // update auth user profile in localStorage and context if available
      try {
        const stored = localStorage.getItem("user");
        const parsed = stored ? JSON.parse(stored) : null;
        if (parsed && parsed._id === sellerId) {
          const updated = { ...parsed, isSeller: true, seller: data.seller };
          localStorage.setItem("user", JSON.stringify(updated));
          if (typeof setUserProfile === "function") setUserProfile(updated);
        }
      } catch (e) {
        // ignore
      }
      return data.seller;
    },
    [token, setUserProfile]
  );

  return (
    <SellerContext.Provider
      value={{ seller, loading, fetchSeller, addSale, becomeSeller }}
    >
      {children}
    </SellerContext.Provider>
  );
};

export const useSeller = () => {
  const ctx = useContext(SellerContext);
  if (!ctx) throw new Error("useSeller must be used within SellerProvider");
  return ctx;
};

export default SellerContext;
