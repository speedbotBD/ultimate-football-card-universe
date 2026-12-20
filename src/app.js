const express = require("express");
const app = express();
const authRoutes = require("./modules/auth/auth.routes");
const playerRoutes = require("./modules/players/player.routes");
const packRoutes = require("./modules/packs/pack.routes");
const { protect, authorize } = require("./middlewares/auth.middleware");
const walletRoutes = require("./modules/wallet/wallet.routes");
const spinRoutes = require("./modules/spin/spin.routes");
const collectionRoutes = require("./modules/collection/collection.routes");
const leaderboardRoutes = require("./modules/leaderboard/leaderboard.routes");
const cors = require("cors");

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Football Card Universe API is running",
    });
});

// Test routes (Phase 1-এর টেস্ট রুট, চাইলে রাখতে পারেন বা মুছে দিতে পারেন)
app.get("/api/test/protected", protect, (req, res) => {
    res.json({ success: true, message: "You accessed protected route", user: req.user });
});

app.get("/api/test/admin-only", protect, authorize("admin"), (req, res) => {
    res.json({ success: true, message: "Welcome admin" });
});

// Main Routes
app.use("/api/auth", authRoutes);
app.use("/api/players", playerRoutes);
app.use("/api/admin/players", playerRoutes);
app.use("/api/packs", packRoutes);
app.use("/api/admin/packs", packRoutes);
app.use("/api/wallet", walletRoutes);
app.use("/api/spin", spinRoutes);
app.use("/api/collection", collectionRoutes);
app.use("/api/leaderboard", leaderboardRoutes);


// 404 handler
app.use((req, res) => {
    res.status(404).json({ success: false, message: "Route not found" });
});

// Global error handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(err.status || 500).json({
        success: false,
        message: err.message || "Internal server error",
    });
});

module.exports = app;