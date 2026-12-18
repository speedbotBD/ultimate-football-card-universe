require("dotenv").config();

if(!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not defined in .env file");
}

if(!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is not defined in .env file");
}

const env = {
    PORT: process.env.PORT || 5000,
    NODE_ENV: process.env.NODE_ENV || "development",
    DATABASE_URL: process.env.DATABASE_URL,
    JWT_SECRET: process.env.JWT_SECRET,
    CLOUDINARY_CLOUD_NAME: process.env.CLOUDINARY_CLOUD_NAME,
    CLOUDINARY_API_KEY: process.env.CLOUDINARY_API_KEY,
    CLOUDINARY_API_SECRET: process.env.CLOUDINARY_API_SECRET,
};

module.exports = env;