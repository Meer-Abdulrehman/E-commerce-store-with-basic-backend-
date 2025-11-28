import React from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Cart = () => {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    totalItems,
    totalPrice,
    clearCart,
  } = useCart();
  const navigate = useNavigate();

  if (!cart.length) {
    return (
      <div className="max-w-4xl mx-auto py-20 px-4 text-center">
        <h2 className="text-2xl font-semibold mb-4">Your cart is empty</h2>
        <button
          onClick={() => navigate("/products")}
          className="bg-orange-500 text-white px-4 py-2 rounded"
        >
          Browse Products
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto py-12 px-4">
      <h1 className="text-3xl font-bold mb-6">Shopping Cart</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-4 bg-white p-4 rounded shadow"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-24 h-24 object-cover rounded"
              />
              <div className="flex-1">
                <h3 className="font-semibold">{item.name}</h3>
                <p className="text-sm text-gray-500">{item.price}</p>
                <div className="flex items-center gap-2 mt-2">
                  <button
                    onClick={() =>
                      updateQuantity(
                        item.id,
                        Math.max(1, (item.quantity || 1) - 1)
                      )
                    }
                    className="px-2 py-1 border rounded"
                  >
                    -
                  </button>
                  <span className="px-3">{item.quantity}</span>
                  <button
                    onClick={() =>
                      updateQuantity(item.id, (item.quantity || 1) + 1)
                    }
                    className="px-2 py-1 border rounded"
                  >
                    +
                  </button>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold">
                  ${((item.unitPrice || 0) * (item.quantity || 0)).toFixed(2)}
                </p>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-sm text-red-500 mt-2"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <aside className="bg-white p-6 rounded shadow">
          <p className="text-sm text-gray-600">Items: {totalItems}</p>
          <p className="text-2xl font-bold mt-2">${totalPrice.toFixed(2)}</p>
          <div className="mt-4 space-y-2">
            <button
              className="w-full bg-green-600 text-white py-2 rounded"
              onClick={() => alert("Checkout placeholder")}
            >
              Checkout
            </button>
            <button
              className="w-full border py-2 rounded"
              onClick={() => {
                clearCart();
              }}
            >
              Clear Cart
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Cart;
