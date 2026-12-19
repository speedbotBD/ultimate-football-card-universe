const { createPlayerSchema } = require("./player.validation");
const { createPlayer, getAllPlayers, updatePlayer, togglePublishPlayer, toggleDisablePlayer } = require("./player.service");
const uploadToCloudinary = require("../../utils/uploadToCloudinary");

async function createPlayerHandler(req, res, next) {
    try {
        const validation = createPlayerSchema.safeParse(req.body);
        if (!validation.success) {
            return res.status(400).json({
                success: false,
                message: "Validation failed",
                errors: validation.error.issues.map((e) => e.message),
            });
        }

        const data = validation.data;
        if (data.baseOVR > data.maxOVR) {
            return res.status(400).json({
                success: false,
                message: "baseOVR cannot be greater than maxOVR",
            });
        }

        if (req.file) {
            const result = await uploadToCloudinary(req.file.buffer, "ufcu/players");
            data.image = result.secure_url;
        }

        const player = await createPlayer(data);
        res.status(201).json({
            success: true,
            message: "Player created successfully",
            data: player,
        });
    } catch (error) {
        next(error);
    }
}

async function getAllPlayersHandler(req, res, next) {
    try {
        const players = await getAllPlayers();
        res.status(200).json({ success: true, data: players });
    } catch (error) {
        next(error);
    }
}

async function updatePlayerHandler(req, res, next) {
    try {
        const player = await updatePlayer(req.params.id, req.body);
        res.status(200).json({ success: true, message: "Player updated", data: player });
    } catch (error) {
        next(error);
    }
}

async function togglePublishHandler(req, res, next) {
    try {
        const player = await togglePublishPlayer(req.params.id);
        res.status(200).json({ success: true, message: `Player ${player.published ? "published" : "unpublished"}`, data: player });
    } catch (error) {
        next(error);
    }
}

async function toggleDisableHandler(req, res, next) {
    try {
        const player = await toggleDisablePlayer(req.params.id);
        res.status(200).json({ success: true, message: `Player ${player.isDisabled ? "disabled" : "enabled"}`, data: player });
    } catch (error) {
        next(error);
    }
}

module.exports = {
    createPlayerHandler,
    getAllPlayersHandler,
    updatePlayerHandler,
    togglePublishHandler,
    toggleDisableHandler,
};