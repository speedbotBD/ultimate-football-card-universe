const express = require("express");
const router = express.Router();
const { getCollectionLeaderboardHandler } = require("./leaderboard.controller");

router.get("/collection", getCollectionLeaderboardHandler);

module.exports = router;