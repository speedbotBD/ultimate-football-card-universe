const { getUserCollection, getCardById, releaseCard, upgradeCard } = require("./collection.service");

async function getCollectionHandler(req, res, next) {
    try {
        const cards = await getUserCollection(req.user.userId);
        res.status(200).json({ success: true, data: cards });
    } catch (error) {
        next(error);
    }
}

async function getCardHandler(req, res, next) {
    try {
        const card = await getCardById(req.user.userId, req.params.id);
        res.status(200).json({ success: true, data: card });
    } catch (error) {
        next(error);
    }
}

async function releaseCardHandler(req, res, next) {
    try {
        const result = await releaseCard(req.user.userId, req.params.id);
        res.status(200).json({
            success: true,
            message: `Card released. You earned ${result.reward} coins.`,
            data: result,
        });
    } catch (error) {
        next(error);
    }
}

async function upgradeCardHandler(req, res, next) {
    try {
        const card = await upgradeCard(req.user.userId, req.params.id, req.body.useToken);
        res.status(200).json({
            success: true,
            message: "Card upgraded successfully",
            data: card,
        });
    } catch (error) {
        next(error);
    }
}

module.exports = {
    getCollectionHandler,
    getCardHandler,
    releaseCardHandler,
    upgradeCardHandler,
};