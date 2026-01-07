const express = require("express");
const next = require("next");
const mongoose = require("mongoose");
require("dotenv").config();

const PORT = process.env.PORT || 3000;
const dev = process.env.NODE_ENV !== "production";

// Next.js app
const app = next({ dev });
const handle = app.getRequestHandler();

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URL)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB Error:", err));

app.prepare().then(() => {
  const server = express();

  // Middlewares
  server.use(express.json());
  server.use(express.urlencoded({ extended: true }));

  // Health check (test API)
  server.get("/api/health", (req, res) => {
    res.json({ status: "Booking Backend Running ✅" });
  });

  // Next.js handles all routes
  server.all("*", (req, res) => {
    return handle(req, res);
  });

  server.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
});
