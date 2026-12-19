const { getWallet, getTransactions } = require("./wallet.service");

async function getWalletHandler(req, res, next) {
    try {
        const wallet = await getWallet(req.user.userId);
        res.status(200).json({ success: true, data: wallet });
    } catch (error) {
        next(error);
    }
}

async function getTransactionsHandler(req, res, next) {
    try {
        const transactions = await getTransactions(req.user.userId);
        res.status(200).json({ success: true, data: transactions });
    } catch (error) {
        next(error);
    }
}

module.exports = { getWalletHandler, getTransactionsHandler };