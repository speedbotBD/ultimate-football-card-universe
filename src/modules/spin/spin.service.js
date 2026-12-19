const DailySpin = require("../../models/dailyspin.model");
const { addCoins } = require("../wallet/wallet.service");

function getDhakaDateString() {
    const now = new Date();
    const dhakaTime = new Date(now.getTime() + 6 * 60 * 60 * 1000);
    return dhakaTime.toISOString().split("T")[0];
}

function getRandomCoinReward() {
    // Weighted random: 10-500
    // কম coin = বেশি সম্ভাবনা, বেশি coin = কম সম্ভাবনা
    const rand = Math.random();
    if (rand < 0.5) {
        return Math.floor(Math.random() * 40) + 10; // 10-49 (50% chance)
    } else if (rand < 0.8) {
        return Math.floor(Math.random() * 100) + 50; // 50-149 (30% chance)
    } else if (rand < 0.95) {
        return Math.floor(Math.random() * 150) + 150; // 150-299 (15% chance)
    } else if (rand < 0.99) {
        return Math.floor(Math.random() * 101) + 300; // 300-400 (4% chance)
    } else {
        return Math.floor(Math.random() * 101) + 400; // 400-500 (1% chance)
    }
}

async function dailySpin(userId) {
    const spinDate = getDhakaDateString();

    const existing = await DailySpin.findOne({ user: userId, spinDate });
    if (existing) {
        const error = new Error("You have already used today's free spin");
        error.status = 400;
        throw error;
    }

    const rewardCoins = getRandomCoinReward();

    const spin = await DailySpin.create({
        user: userId,
        spinDate,
        rewardCoins,
    });

    const wallet = await addCoins(userId, rewardCoins, "daily_spin", `Daily spin reward: ${rewardCoins} coins`);

    return { spin, wallet, rewardCoins };
}

async function getSpinHistory(userId) {
    return await DailySpin.find({ user: userId }).sort({ createdAt: -1 }).limit(30);
}

module.exports = { dailySpin, getSpinHistory };