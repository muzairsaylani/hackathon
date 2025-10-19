import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";
import vitalRoutes from "./routes/vitalRoutes.js";

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// ✅ Middleware
app.use(express.json()); // <-- FIXED
app.use(cors({ origin: process.env.FRONTEND_URL || "*" }));

// ✅ Root route (optional health check)
app.get("/", (req, res) => {
  res.send("API running successfully 🚀");
});

// ✅ API routes
app.use("/api", userRoutes);
app.use("/api", vitalRoutes); // ✅ new vitals routes

export default app;
