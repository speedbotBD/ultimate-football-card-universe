const { dailySpin, getSpinHistory } = require("./spin.service");

async function dailySpinHandler(req, res, next) {
    try {
        const result = await dailySpin(req.user.userId);
        res.status(200).json({
            success: true,
            message: `You won ${result.rewardCoins} coins!`,
            data: {
                rewardCoins: result.rewardCoins,
                wallet: result.wallet,
                spin: result.spin,
            },
        });
    } catch (error) {
        next(error);
    }
}

async function getSpinHistoryHandler(req, res, next) {
    try {
        const history = await getSpinHistory(req.user.userId);
        res.status(200).json({ success: true, data: history });
    } catch (error) {
        next(error);
    }
}

module.exports = { dailySpinHandler, getSpinHistoryHandler };