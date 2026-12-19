const UserCard = require("../../models/usercard.model");
const { addCoins, deductCoins } = require("../wallet/wallet.service");

async function getUserCollection(userId) {
    return await UserCard.find({ user: userId, status: "active" })
        .populate("player")
        .sort({ createdAt: -1 });
}

async function getCardById(userId, cardId) {
    const card = await UserCard.findOne({ _id: cardId, user: userId, status: "active" }).populate("player");
    if (!card) {
        const error = new Error("Card not found");
        error.status = 404;
        throw error;
    }
    return card;
}

async function releaseCard(userId, cardId) {
    const card = await UserCard.findOne({ _id: cardId, user: userId, status: "active" }).populate("player");
    if (!card) {
        const error = new Error("Card not found");
        error.status = 404;
        throw error;
    }

    const releaseRewards = {
        Common: 10,
        Rare: 25,
        Epic: 100,
        Legendary: 250,
        Showtime: 500,
        Iconic: 1000,
    };

    const reward = releaseRewards[card.player.rarity] || 10;

    await addCoins(userId, reward, "card_release", `Released ${card.player.name}`);

    card.status = "released";
    await card.save();

    return { card, reward };
}

async function upgradeCard(userId, cardId, useToken = false) {
    const card = await UserCard.findOne({ _id: cardId, user: userId, status: "active" }).populate("player");
    if (!card) {
        const error = new Error("Card not found");
        error.status = 404;
        throw error;
    }

    if (card.currentOVR >= card.player.maxOVR) {
        const error = new Error("Card is already at max OVR");
        error.status = 400;
        throw error;
    }

    let upgradeCost = (card.currentOVR - 80) * 50;
    if (upgradeCost <= 0) upgradeCost = 100;

    if (!useToken) {
        await deductCoins(userId, upgradeCost, "card_upgrade", `Upgraded ${card.player.name}`);
    }

    card.currentOVR += 1;
    card.upgradeLevel += 1;
    await card.save();

    return card;
}

module.exports = { getUserCollection, getCardById, releaseCard, upgradeCard };