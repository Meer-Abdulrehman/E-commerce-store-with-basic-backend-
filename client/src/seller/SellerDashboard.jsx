import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useSeller, SellerProvider } from "../context/SellerContext";

const DashboardContent = () => {
  const { user } = useAuth();
  const { seller, loading, fetchSeller, addSale, becomeSeller } = useSeller();
  const [error, setError] = useState(null);
  const [role, setRole] = useState("");
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    if (user?._id) {
      fetchSeller(user._id).catch((e) => setError(e.message || "Failed"));
    }
  }, [user, fetchSeller]);

  const handleSimulateSale = async () => {
    setError(null);
    try {
      await addSale(user._id, { quantity: 1 });
    } catch (e) {
      setError(e.message || "Sale failed");
    }
  };

  if (loading) return <div>Loading seller dashboard...</div>;

  // If user is not a seller (no seller data), show form to become a seller
  if (!seller) {
    return (
      <div style={{ padding: 20 }}>
        <h2>Become a Seller</h2>
        <p>Fill the form below to create your seller dashboard.</p>
        <div style={{ marginTop: 12 }}>
          <label style={{ display: "block", marginBottom: 6 }}>
            Role (optional)
          </label>
          <input
            type="text"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            placeholder="e.g. Individual / Business"
            style={{ padding: 8, width: 300 }}
          />
        </div>
        <div style={{ marginTop: 12 }}>
          <button
            disabled={creating}
            onClick={async () => {
              setError(null);
              setCreating(true);
              try {
                await becomeSeller(user._id, { role });
                await fetchSeller(user._id);
              } catch (e) {
                setError(e.message || "Failed to become seller");
              } finally {
                setCreating(false);
              }
            }}
            className="bg-orange-500 text-white px-4 py-2 rounded"
          >
            {creating ? "Creating..." : "Create Seller Dashboard"}
          </button>
        </div>
        {error && <div style={{ color: "red", marginTop: 8 }}>{error}</div>}
      </div>
    );
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Seller Dashboard</h2>
      {error && <div style={{ color: "red" }}>{error}</div>}
      <div>
        <strong>Level:</strong> {seller.level}
      </div>
      <div>
        <strong>Total Sales:</strong> {seller.totalSales}
      </div>
      <div style={{ marginTop: 12 }}>
        <strong>Recent Sales (latest first):</strong>
        <ul>
          {(seller.sales || [])
            .slice()
            .reverse()
          
            .map((s, idx) => (
              <li key={idx}>
                {new Date(s.date).toLocaleString()} — qty: {s.quantity}
              </li>
            ))}
        </ul>
      </div>

      <button
        onClick={handleSimulateSale}
        className="mt-3 bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 transition"
      >
        Simulate Sale 
      </button>
    </div>
  );
};

const SellerDashboard = () => (
  <SellerProvider>
    <DashboardContent />
  </SellerProvider>
);

export default SellerDashboard;
