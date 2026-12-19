const mongoose = require("mongoose");

const dailySpinSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        spinDate: {
            type: String, // "YYYY-MM-DD" (Asia/Dhaka)
            required: true,
        },
        rewardCoins: {
            type: Number,
            required: true,
        },
    },
    { timestamps: true }
);

dailySpinSchema.index({ user: 1, spinDate: 1 }, { unique: true });

module.exports = mongoose.model("DailySpin", dailySpinSchema);