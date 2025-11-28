import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Footer from "./components/Fotter";
import AllProducts from "./pages/AllProducts";
import About from "./pages/About";
import Signup from "./pages/Signup";
import ProductDetail from "./pages/ProductDetail";
import ScrollToTop from "./components/ScrollToTop";
import WishlistSidebar from "./components/wishList";
import SellerDashboard from "./seller/SellerDashboard";
import Cart from "./pages/Cart";

function App() {
  const [openWishlist, setOpenWishlist] = useState(false); // ✅ NEW state

  return (
    <div className="mx-4 sm:mx-[6%]">
      <BrowserRouter>
        <ScrollToTop />

        {/* Pass setOpenWishlist to navbar */}
        <Navbar setOpenWishlist={setOpenWishlist} />

        {/* Wishlist Sidebar */}
        <WishlistSidebar open={openWishlist} setOpen={setOpenWishlist} />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<AllProducts />} />
          <Route path="/about" element={<About />} />
          <Route path="/allproducts" element={<AllProducts />} />
          <Route path="/products/:productId" element={<ProductDetail />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/seller/dashboard" element={<SellerDashboard />} />
        </Routes>

        <Footer />
      </BrowserRouter>

      <ToastContainer position="top-right" autoClose={3000} hideProgressBar />
    </div>
  );
}

export default App;
