const mongoose = require("mongoose");

const RARITIES = ["Common", "Rare", "Epic", "Legendary", "Showtime", "Iconic"];
const POSITIONS = ["ST", "CF", "LW", "RW", "CM", "CDM", "CAM", "CB", "LB", "RB", "GK"];

const playerSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },
        position: {
            type: String,
            required: true,
            enum: POSITIONS,
        },
        club: {
            type: String,
            required: true,
            trim: true,
        },
        country: {
            type: String,
            required: true,
            trim: true,
        },
        baseOVR: {
            type: Number,
            required: true,
            min: 1,
            max: 99,
        },
        maxOVR: {
            type: Number,
            required: true,
            min: 1,
            max: 99,
        },
        rarity: {
            type: String,
            required: true,
            enum: RARITIES,
        },
        image: {
            type: String,
            default: "",
        },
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

module.exports = mongoose.model("Player", playerSchema);
module.exports.RARITIES = RARITIES;
module.exports.POSITIONS = POSITIONS;