const mongoose = require("mongoose");

const packSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
            unique: true,
        },
        description: {
            type: String,
            default: "",
            trim: true,
        },
        coverImage: {
            type: String,
            default: "",
        },
        spinCost: {
            type: Number,
            required: true,
            min: 0,
            default: 100,
        },
        cards: [
            {
                player: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: "Player",
                    required: true,
                },
                weight: {
                    type: Number,
                    required: true,
                    min: 1,
                    default: 1,
                },
            },
        ],
        published: {
            type: Boolean,
            default: false,
        },
        isDisabled: {
            type: Boolean,
            default: false,
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Pack", packSchema);