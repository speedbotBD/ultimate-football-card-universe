const { createPackSchema } = require("./pack.validation");
const { 
    createPack, getAllPacks, openPack, 
    updatePack, togglePublishPack, toggleDisablePack 
} = require("./pack.service");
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

async function updatePackHandler(req, res, next) {
    try {
        const pack = await updatePack(req.params.id, req.body);
        res.status(200).json({ success: true, message: "Pack updated", data: pack });
    } catch (error) {
        next(error);
    }
}

async function togglePublishHandler(req, res, next) {
    try {
        const pack = await togglePublishPack(req.params.id);
        res.status(200).json({ success: true, message: `Pack ${pack.published ? "published" : "unpublished"}`, data: pack });
    } catch (error) {
        next(error);
    }
}

async function toggleDisableHandler(req, res, next) {
    try {
        const pack = await toggleDisablePack(req.params.id);
        res.status(200).json({ success: true, message: `Pack ${pack.isDisabled ? "disabled" : "enabled"}`, data: pack });
    } catch (error) {
        next(error);
    }
}

// module.exports আপডেট করুন:
module.exports = { 
    createPackHandler, 
    getAllPacksHandler, 
    openPackHandler, 
    updatePackHandler, 
    togglePublishHandler, 
    toggleDisableHandler 
};