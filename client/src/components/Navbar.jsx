import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AiOutlineHeart } from "react-icons/ai";
import { AiOutlineShoppingCart } from "react-icons/ai";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

const Navbar = ({ setOpenWishlist }) => {
  const { user, logout } = useAuth();
  const { totalItems } = useCart();
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);

  const initials =
    (user?.name || user?.email || "").trim().charAt(0).toUpperCase() || "?";

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/");
    } finally {
      setShowMenu(false);
    }
  };

  return (
    <nav className="flex justify-between items-center px-8 py-4 bg-orange-500 text-white font-bold rounded-lg mx-auto mt-4 border border-white max-w-6xl z-50 relative">
      <Link to="/" className="text-2xl hover:text-gray-200 transition-colors">
        MyStore
      </Link>

      <ul className="flex space-x-6 list-none m-0 p-0 items-center">
        <li>
          <Link to="/" className="hover:text-gray-200 transition-colors">
            Home
          </Link>
        </li>

        <li>
          <Link
            to="/products"
            className="hover:text-gray-200 transition-colors"
          >
            All Products
          </Link>
        </li>

        <li>
          <Link to="/about" className="hover:text-gray-200 transition-colors">
            About Us
          </Link>
        </li>

        {user?.isSeller && (
          <li>
            <Link
              to="/seller/dashboard"
              className="hover:text-gray-200 transition-colors"
            >
              Seller
            </Link>
          </li>
        )}

        {/* ❤️ Wishlist Icon */}
        <li>
          <button
            type="button"
            onClick={() => setOpenWishlist(true)}
            className="text-2xl hover:text-gray-100 transition-colors"
          >
            <AiOutlineHeart />
          </button>
        </li>

        {/* 🛒 Cart Icon */}
        <li>
          <Link
            to="/cart"
            className="relative text-2xl hover:text-gray-100 transition-colors"
          >
            <AiOutlineShoppingCart />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-3 bg-red-600 text-white rounded-full text-xs px-2">
                {totalItems}
              </span>
            )}
          </Link>
        </li>

        {!user && (
          <li>
            <Link
              to="/signup"
              className="hover:text-gray-200 transition-colors"
            >
              Signup
            </Link>
          </li>
        )}

        {user && (
          <li className="relative">
            <button
              type="button"
              onClick={() => setShowMenu((prev) => !prev)}
              className="w-10 h-10 rounded-full bg-white text-blue-500 flex items-center justify-center text-lg cursor-pointer"
            >
              {initials}
            </button>

            {showMenu && (
              <button
                type="button"
                onClick={handleLogout}
                className="absolute right-0 mt-2 bg-white text-blue-500 px-4 py-2 rounded shadow-md hover:bg-blue-50"
              >
                Logout
              </button>
            )}
          </li>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;
