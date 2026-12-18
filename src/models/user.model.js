const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    
    username: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        minlength: 3,
        maxlength: 30,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
    },
    passwordHash: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        enum: ["user", "admin"],
        default: "user",
    },
    coins: {
        type: Number,
        default: 0,
        min: 0,
    },

},
{
    timestamps: true,
}
)

module.exports = mongoose.model("user", userSchema);