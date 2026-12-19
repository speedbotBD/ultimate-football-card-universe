const UserCard = require("../../models/usercard.model");

async function getCollectionLeaderboard(limit = 50) {
    const leaderboard = await UserCard.aggregate([
        { $match: { status: "active" } },
        {
            $group: {
                _id: "$user",
                totalPower: { $sum: "$currentOVR" },
                cardCount: { $sum: 1 },
            },
        },
        {
            $lookup: {
                from: "users",
                localField: "_id",
                foreignField: "_id",
                as: "user",
            },
        },
        { $unwind: "$user" },
        {
            $project: {
                _id: 0,
                userId: "$_id",
                username: "$user.username",
                totalPower: 1,
                cardCount: 1,
            },
        },
        { $sort: { totalPower: -1 } },
        { $limit: limit },
    ]);

    return leaderboard;
}

module.exports = { getCollectionLeaderboard };