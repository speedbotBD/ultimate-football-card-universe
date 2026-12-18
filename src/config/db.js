const mongoose = require("mongoose");

const env = require("./env");

async function connectDB() {
    try {
        await mongoose.connect(env.DATABASE_URL);
        console.log("Database Connected Successfully");
    } catch (error) {
        throw error;
    }
}

module.exports = connectDB;