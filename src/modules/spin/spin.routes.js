const express = require("express");
const router = express.Router();
const { dailySpinHandler, getSpinHistoryHandler } = require("./spin.controller");
const { protect } = require("../../middlewares/auth.middleware");

router.post("/daily", protect, dailySpinHandler);
router.get("/history", protect, getSpinHistoryHandler);

module.exports = router;