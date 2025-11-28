import express from "express";
import dotenv from "dotenv"; //TODO
import cors from "cors"; //TODO
import connectDB from "./config/db.js"; 
import userRoutes from "./routes/userRoutes.js";
import User from "./models/User.js";

dotenv.config();
connectDB();

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json());

// Routes
app.use("/api/users", userRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("API is running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
