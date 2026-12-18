const Pack = require("../../models/pack.model");

async function createPack(data) {
    return await Pack.create(data);
}

async function getAllPacks() {
    return await Pack.find().populate("cards.player").sort({ createdAt: -1 });
}

module.exports = { createPack, getAllPacks };