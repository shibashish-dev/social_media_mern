import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";

import connectDB from "./lib/db.js";
import cookieParser from "cookie-parser";

// Routes
import authRoutes from "./routes/auth.route.js";
import circleRoutes from "./routes/circle.route.js";
import userRoutes from "./routes/user.route.js";
import postRoutes from "./routes/post.route.js";
import { fileURLToPath } from "url";

// Configs
dotenv.config();

// Variables
const PORT = process.env.PORT || 3000;
const app = express();

// App uses
app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true, // Allow cookies to be sent with requests
  })
);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/circle", circleRoutes);
app.use("/api/users", userRoutes);
app.use("/api/posts", postRoutes);
app.use("/uploads", express.static(path.join(__dirname, "storage/upload")));

// Server listening
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  connectDB();
});
