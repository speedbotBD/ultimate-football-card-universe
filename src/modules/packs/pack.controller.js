const { createPackSchema } = require("./pack.validation");
const { createPack, getAllPacks, openPack } = require("./pack.service");
const uploadToCloudinary = require("../../utils/uploadToCloudinary");

async function createPackHandler(req, res, next) {
    try {
        const validation = createPackSchema.safeParse(req.body);
        if (!validation.success) {
            return res.status(400).json({
                success: false,
                message: "Validation failed",
                errors: validation.error.issues.map((e) => e.message),
            });
        }

        const data = validation.data;
        if (!data.cards || data.cards.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Pack must contain at least one card",
            });
        }

        if (req.file) {
            const result = await uploadToCloudinary(req.file.buffer, "ufcu/packs");
            data.coverImage = result.secure_url;
        }

        const pack = await createPack(data);
        res.status(201).json({
            success: true,
            message: "Pack created successfully",
            data: pack,
        });
    } catch (error) {
        next(error);
    }
}

async function getAllPacksHandler(req, res, next) {
    try {
        const packs = await getAllPacks();
        res.status(200).json({ success: true, data: packs });
    } catch (error) {
        next(error);
    }
}

async function openPackHandler(req, res, next) {
    try {
        const { packId } = req.params;
        const result = await openPack(req.user.userId, packId);

        res.status(200).json({
            success: true,
            message: "Pack opened successfully",
            data: {
                pack: { id: result.pack._id, name: result.pack.name },
                player: result.player,
                userCard: result.userCard,
            },
        });
    } catch (error) {
        next(error);
    }
}

module.exports = { createPackHandler, getAllPacksHandler, openPackHandler };