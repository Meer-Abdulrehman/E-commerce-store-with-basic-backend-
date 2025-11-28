import User from "../models/User.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

// Generate JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "30d" });
};

// Register User
const registerUser = async (req, res) => {
  const { name, email, password, isSeller } = req.body;

  const userExists = await User.findOne({ email });
  if (userExists) {
    return res.status(400).json({ message: "User already exists" });
  }

  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  const userData = { name, email, password: hashedPassword };
  if (isSeller) {
    userData.isSeller = true;
    userData.seller = { level: 1, totalSales: 0, sales: [] };
  }

  const user = await User.create(userData);

  if (user) {
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      isSeller: user.isSeller,
      token: generateToken(user._id),
    });
  } else {
    res.status(400).json({ message: "Invalid user data" });
  }
};

// Add a sale event for a seller
const addSale = async (req, res) => {
  try {
    const sellerId = req.params.id;
    const { productId, quantity = 1 } = req.body;

    // allow any authenticated user (buyer or seller) to record a sale for the seller
    const user = await User.findById(sellerId);
    if (!user || !user.isSeller) {
      return res.status(404).json({ message: "Seller not found" });
    }

    // push sale event
    user.seller.sales.push({ productId, quantity, date: new Date() });
    user.seller.totalSales = (user.seller.totalSales || 0) + Number(quantity);

    // compute sales in the last 5 days
    const fiveDaysAgo = new Date(Date.now() - 5 * 24 * 60 * 60 * 1000);
    const recentSalesQty = user.seller.sales
      .filter((s) => new Date(s.date) >= fiveDaysAgo)
      .reduce((acc, s) => acc + (s.quantity || 0), 0);

    // If reached threshold, increase level (simple example: level 2 when >=10 in 5 days)
    if (recentSalesQty >= 10 && user.seller.level < 2) {
      user.seller.level = 2;
    }

    await user.save();

    return res.json({ seller: user.seller });
  } catch (error) {
    console.error("addSale error:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

// Update user's cart (save server-side copy)
const updateCart = async (req, res) => {
  try {
    const userId = req.params.id;
    if (req.userId !== userId) return res.status(403).json({ message: "Forbidden" });

    const { cart } = req.body;
    if (!Array.isArray(cart)) return res.status(400).json({ message: "Cart must be an array" });

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    // normalize items and set addedAt if missing
    user.cart = cart.map((it) => ({
      productId: it.productId || null,
      name: it.name || "",
      unitPrice: Number(it.unitPrice || it.price || 0) || 0,
      quantity: Number(it.quantity || 1) || 1,
      addedAt: it.addedAt ? new Date(it.addedAt) : new Date(),
    }));

    user.cartUpdatedAt = new Date();
    // reset reminder flag so new reminder can be sent later
    user.cartReminderSentAt = undefined;

    await user.save();

    return res.json({ cart: user.cart, cartUpdatedAt: user.cartUpdatedAt });
  } catch (error) {
    console.error("updateCart error:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

// Clear cart on successful checkout
const clearCart = async (req, res) => {
  try {
    const userId = req.params.id;
    if (req.userId !== userId) return res.status(403).json({ message: "Forbidden" });

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.cart = [];
    user.cartUpdatedAt = new Date();
    user.cartReminderSentAt = undefined;

    await user.save();

    return res.json({ message: "Cart cleared" });
  } catch (error) {
    console.error("clearCart error:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

// Get seller dashboard data
const getSellerDashboard = async (req, res) => {
  try {
    const sellerId = req.params.id;
    const user = await User.findById(sellerId);
    if (!user || !user.isSeller) {
      return res.status(404).json({ message: "Seller not found" });
    }

    return res.json({ seller: user.seller });
  } catch (error) {
    console.error("getSellerDashboard error:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

// Become seller (enable seller fields for existing user)
const becomeSeller = async (req, res) => {
  try {
    const userId = req.params.id;
    if (req.userId !== userId) {
      return res.status(403).json({ message: "Forbidden" });
    }

    const { role } = req.body; // optional extra info

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.isSeller = true;
    user.seller = user.seller || { level: 1, totalSales: 0, sales: [] };
    if (role) user.seller.role = role;

    await user.save();

    return res.json({ message: "Seller account created", seller: user.seller });
  } catch (error) {
    console.error("becomeSeller error:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

// Authenticate User
const authUser = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (user && (await user.matchPassword(password))) {
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      isSeller: user.isSeller || false,
      seller: user.seller || null,
      token: generateToken(user._id),
    });
  } else {
    res.status(401).json({ message: "Invalid email or password" });
  }
};

// Logout User
const logoutUser = async (req, res) => {
  try {
    res.json({ message: "Logged out successfully" });
  } catch (error) {
    res.status(500).json({ message: "Logout failed" });
  }
};

export {
  registerUser,
  authUser,
  logoutUser,
  addSale,
  getSellerDashboard,
  becomeSeller,
  updateCart,
  clearCart,
};
