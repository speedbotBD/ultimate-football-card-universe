const mongoose = require("mongoose");

const userCardSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        player: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Player",
            required: true,
        },
        currentOVR: {
            type: Number,
            required: true,
        },
        upgradeLevel: {
            type: Number,
            default: 0,
            min: 0,
        },
        acquiredFrom: {
            type: String,
            enum: ["pack_open", "weekly_reward", "admin"],
            default: "pack_open",
        },
        status: {
            type: String,
            enum: ["active", "released"],
            default: "active",
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model("UserCard", userCardSchema);