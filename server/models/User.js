import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const saleSchema = new mongoose.Schema({
  productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
  quantity: { type: Number, default: 1 },
  date: { type: Date, default: Date.now },
});

const sellerSchema = new mongoose.Schema({
  level: { type: Number, default: 1 },
  totalSales: { type: Number, default: 0 },
  sales: [saleSchema],
});

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    isSeller: { type: Boolean, default: false },
    seller: { type: sellerSchema, default: undefined },
  },
  { timestamps: true }
);

// Method
userSchema.methods.matchPassword = function (enteredPassword) {
  return bcrypt.compare(enteredPassword, this.password);
};

export default mongoose.model("User", userSchema);
