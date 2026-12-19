const Player = require("../../models/player.model");

async function createPlayer(data) {
    return await Player.create(data);
}

async function getAllPlayers() {
    return await Player.find().sort({ createdAt: -1 });
}

async function updatePlayer(playerId, data) {
    const player = await Player.findByIdAndUpdate(playerId, data, { new: true, runValidators: true });
    if (!player) {
        const error = new Error("Player not found");
        error.status = 404;
        throw error;
    }
    return player;
}

async function togglePublishPlayer(playerId) {
    const player = await Player.findById(playerId);
    if (!player) {
        const error = new Error("Player not found");
        error.status = 404;
        throw error;
    }
    player.published = !player.published;
    await player.save();
    return player;
}

async function toggleDisablePlayer(playerId) {
    const player = await Player.findById(playerId);
    if (!player) {
        const error = new Error("Player not found");
        error.status = 404;
        throw error;
    }
    player.isDisabled = !player.isDisabled;
    await player.save();
    return player;
}

module.exports = { createPlayer, getAllPlayers, updatePlayer, togglePublishPlayer, toggleDisablePlayer };