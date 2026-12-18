const Player = require("../../models/player.model");

async function createPlayer(data) {
    return await Player.create(data);
}

async function getAllPlayers() {
    return await Player.find().sort({ createdAt: -1 });
}

module.exports = { createPlayer, getAllPlayers };