const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../../models/user.model");
const env = require("../../config/env");

async function registerUser({ username, email, password }) {
    
    const existingEmail = await User.findOne({ email });
    
    if(existingEmail) {
        const error = new Error("Email already exists");
        error.status = 409;
        throw error;
    }

    const existingUsername = await User.findOne({ username });
    if (existingUsername) {
        const error = new Error("Username already exists");
        error.status = 409;
        throw error;
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const user = await User.create({
        username,
        email,
        passwordHash,
    });

    return {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
    };


}

async function loginUser({ email, password }) {
    const user = await User.findOne({ email });
    if (!user) {
        const error = new Error("Invalid email or password");
        error.status = 401;
        throw error;
    }

    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
    if (!isPasswordValid) {
        const error = new Error("Invalid email or password");
        error.status = 401;
        throw error;
    }

    const token = jwt.sign(
        { userId: user._id, role: user.role },
        env.JWT_SECRET,
        { expiresIn: "7d" }
    );

    return {
        user: {
            id: user._id,
            username: user.username,
            email: user.email,
            role: user.role,
        },
        token,
    };
}

module.exports = { registerUser, loginUser };