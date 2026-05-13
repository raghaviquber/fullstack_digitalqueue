import express from "express";
import http from "http";
import { Server } from "socket.io";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors"; // ✅ ADD THIS

import tokenRoutes from "./routes/tokenRoutes.js";
import authRoutes from "./routes/authRoutes.js";

dotenv.config();

const app = express();

// ✅ FIX CORS (THIS WAS MISSING)
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());

// routes
app.use("/api/tokens", tokenRoutes);
app.use("/api/auth", authRoutes);

// create HTTP server
const server = http.createServer(app);

// socket setup
export const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173", // ✅ match frontend
  },
});

// socket connection
io.on("connection", (socket) => {
  console.log("⚡ User connected:", socket.id);

  socket.on("disconnect", () => {
    console.log("❌ User disconnected:", socket.id);
  });
});

// DB connect
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

// start server
server.listen(5000, () => {
  console.log("Server running on port 5000");
});