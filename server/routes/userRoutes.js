import express from "express";
import {
	registerUser,
	authUser,
	logoutUser,
	addSale,
	getSellerDashboard,
	becomeSeller,
	updateCart,
	clearCart,
} from "../controllers/userControllers.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/signup", registerUser);
router.post("/signin", authUser);
router.post("/logout", authMiddleware, logoutUser);

// Seller endpoints
router.post("/:id/sale", authMiddleware, addSale);
router.get("/:id/seller-dashboard", authMiddleware, getSellerDashboard);
router.post("/:id/become-seller", authMiddleware, becomeSeller);
// Cart endpoints
router.put("/:id/cart", authMiddleware, updateCart);
router.post("/:id/checkout", authMiddleware, clearCart);

export default router;
  