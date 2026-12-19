const { getCollectionLeaderboard } = require("./leaderboard.service");

async function getCollectionLeaderboardHandler(req, res, next) {
    try {
        const limit = parseInt(req.query.limit) || 50;
        const leaderboard = await getCollectionLeaderboard(limit);
        res.status(200).json({ success: true, data: leaderboard });
    } catch (error) {
        next(error);
    }
}

module.exports = { getCollectionLeaderboardHandler };