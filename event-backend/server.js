import path from 'path';
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import http from "http";
import { Server as SocketIOServer } from "socket.io";
import sequelize from "./config/db.js";
import bookingRoutes from "./routes/bookingRoutes.js";
import notificationRoutes from "./routes/notificationRoutes.js";
// Import routes
import authRoutes from "./routes/authRoutes.js";
 import eventRoutes from './routes/eventRoutes.js';
import analyticsRoutes from './routes/analytics.js';
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();

const app = express();


const server = http.createServer(app);
const io = new SocketIOServer(server, {
  cors: { origin: process.env.CLIENT_ORIGIN || "http://localhost:3000", credentials: true },
});
app.use(cors({
  origin: "http://localhost:3000",
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));
app.set("io", io);
app.use('/api/analytics', analyticsRoutes);
app.use(express.json());
app.use(cookieParser());
app.use("/api/bookings", bookingRoutes);
app.use("/api/notifications", notificationRoutes); 
// Health check
app.get("/api/health", (req, res) => res.json({ ok: true }));
app.use('/api/events', eventRoutes);

// Routes
app.use("/api/auth", authRoutes);

// Error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ message: err.message || "Server error" });
});

// Start server
const PORT = process.env.PORT || 4000;

(async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ MySQL connected!");
    await sequelize.sync({ alter: true });
    console.log("✅ Models synced!");

    server.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
  } catch (err) {
    console.error("❌ DB connection failed:", err);
  }
})();