const express = require("express");
const authRoutes = require("./modules/auth/auth.routes");

const app = express();

app.use(express.json());

app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Football Card Universe API is running"
    });
});

app.use("/api/auth", authRoutes);

//404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
});
});

//Global error handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(err.status || 500).json({
        success: false,
        message: err.message || "Internal server error",
    })
}) 

module.exports = app;