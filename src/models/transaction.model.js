const mongoose = require("mongoose");

const TRANSACTION_TYPES = ["credit", "debit"];
const TRANSACTION_REASONS = [
    "daily_spin",
    "pack_open",
    "card_release",
    "card_upgrade",
    "weekly_reward",
    "admin_adjustment",
];

const transactionSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        amount: {
            type: Number,
            required: true,
            min: 1,
        },
        type: {
            type: String,
            enum: TRANSACTION_TYPES,
            required: true,
        },
        reason: {
            type: String,
            enum: TRANSACTION_REASONS,
            required: true,
        },
        description: {
            type: String,
            default: "",
            trim: true,
        },
        balanceAfter: {
            type: Number,
            required: true,
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Transaction", transactionSchema);