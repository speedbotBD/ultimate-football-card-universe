const Pack = require("../../models/pack.model");
const Player = require("../../models/player.model");
const UserCard = require("../../models/usercard.model");
const { deductCoins } = require("../wallet/wallet.service");

async function createPack(data) {
    return await Pack.create(data);
}

async function getAllPacks() {
    return await Pack.find().populate("cards.player").sort({ createdAt: -1 });
}

function pickWeightedCard(cards) {
    const totalWeight = cards.reduce((sum, c) => sum + c.weight, 0);
    let random = Math.random() * totalWeight;

    for (const card of cards) {
        random -= card.weight;
        if (random <= 0) {
            return card;
        }
    }
    return cards[cards.length - 1];
}

async function openPack(userId, packId) {
    const pack = await Pack.findById(packId);
    if (!pack) {
        const error = new Error("Pack not found");
        error.status = 404;
        throw error;
    }

    if (!pack.published || pack.isDisabled) {
        const error = new Error("Pack is not available");
        error.status = 400;
        throw error;
    }

    if (!pack.cards || pack.cards.length === 0) {
        const error = new Error("Pack has no cards");
        error.status = 400;
        throw error;
    }

    // ১. Coin কাটুন (balance কম হলে error throw করবে)
    await deductCoins(userId, pack.spinCost, "pack_open", `Opened pack: ${pack.name}`);

    // ২. Weighted random কার্ড বাছুন
    const selectedCard = pickWeightedCard(pack.cards);

    // ৩. Player details আনুন
    const player = await Player.findById(selectedCard.player);
    if (!player || player.isDisabled) {
        const error = new Error("Selected player is not available");
        error.status = 400;
        throw error;
    }

    // ৪. UserCard তৈরি করুন
    const userCard = await UserCard.create({
        user: userId,
        player: player._id,
        currentOVR: player.baseOVR,
        upgradeLevel: 0,
        acquiredFrom: "pack_open",
    });

    return { pack, player, userCard };
}

async function updatePack(packId, data) {
    const pack = await Pack.findByIdAndUpdate(packId, data, { new: true, runValidators: true });
    if (!pack) {
        const error = new Error("Pack not found");
        error.status = 404;
        throw error;
    }
    return pack;
}

async function togglePublishPack(packId) {
    const pack = await Pack.findById(packId);
    if (!pack) {
        const error = new Error("Pack not found");
        error.status = 404;
        throw error;
    }
    pack.published = !pack.published;
    await pack.save();
    return pack;
}

async function toggleDisablePack(packId) {
    const pack = await Pack.findById(packId);
    if (!pack) {
        const error = new Error("Pack not found");
        error.status = 404;
        throw error;
    }
    pack.isDisabled = !pack.isDisabled;
    await pack.save();
    return pack;
}

// module.exports আপডেট করুন:
module.exports = { 
    createPack, 
    getAllPacks, 
    openPack, 
    updatePack, 
    togglePublishPack, 
    toggleDisablePack 
};