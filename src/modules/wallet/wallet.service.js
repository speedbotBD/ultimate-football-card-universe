const Wallet = require("../../models/wallet.model");
const Transaction = require("../../models/transaction.model");

async function getOrCreateWallet(userId) {
    let wallet = await Wallet.findOne({ user: userId });
    if (!wallet) {
        wallet = await Wallet.create({ user: userId, balance: 0 });
    }
    return wallet;
}

async function addCoins(userId, amount, reason, description = "") {
    const wallet = await Wallet.findOneAndUpdate(
        { user: userId },
        { $inc: { balance: amount } },
        { new: true, upsert: true, setDefaultsOnInsert: true }
    );

    await Transaction.create({
        user: userId,
        amount,
        type: "credit",
        reason,
        description,
        balanceAfter: wallet.balance,
    });

    return wallet;
}

async function deductCoins(userId, amount, reason, description = "") {
    const wallet = await Wallet.findOneAndUpdate(
        { user: userId, balance: { $gte: amount } },
        { $inc: { balance: -amount } },
        { new: true }
    );

    if (!wallet) {
        const error = new Error("Insufficient coin balance");
        error.status = 400;
        throw error;
    }

    await Transaction.create({
        user: userId,
        amount,
        type: "debit",
        reason,
        description,
        balanceAfter: wallet.balance,
    });

    return wallet;
}

async function getWallet(userId) {
    return await getOrCreateWallet(userId);
}

async function getTransactions(userId) {
    return await Transaction.find({ user: userId }).sort({ createdAt: -1 }).limit(50);
}

module.exports = {
    getOrCreateWallet,
    addCoins,
    deductCoins,
    getWallet,
    getTransactions,
};