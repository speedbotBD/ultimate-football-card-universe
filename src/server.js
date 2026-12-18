
const app = require("./app");
const env = require("./config/env");
const connectDB = require("./config/db");

const PORT = env.PORT;



async function startServer() {
    try {

        await connectDB();

        app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
});
    } catch(error) {

        console.error("Failed to start server:", error.message);
        process.exit(1);
    }
}

startServer();