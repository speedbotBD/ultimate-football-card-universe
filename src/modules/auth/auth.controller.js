const { registerSchema, loginSchema } = require("./auth.validation");
const { registerUser, loginUser } = require("./auth.service");

async function register(req, res, next) {
    try {
        const validation = registerSchema.safeParse(req.body);
        if (!validation.success) {
            return res.status(400).json({
                success: false,
                message: "Validation failed",
                errors: validation.error.issues.map((e) => e.message),
            });
        }

        const user = await registerUser(validation.data);

        res.status(201).json({
            success: true,
            message: "User registered successfully",
            data: user,
        });
    } catch (error) {
        next(error);
    }
}

async function login(req, res, next) {
    try {
        const validation = loginSchema.safeParse(req.body);
        if (!validation.success) {
            return res.status(400).json({
                success: false,
                message: "Validation failed",
                errors: validation.error.issues.map((e) => e.message),
            });
        }

        const result = await loginUser(validation.data);

        res.status(200).json({
            success: true,
            message: "Login successful",
            data: result,
        });
    } catch (error) {
        next(error);
    }
}

module.exports = { register, login };