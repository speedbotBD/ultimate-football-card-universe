const express = require("express");
const router = express.Router();
const { createPlayerHandler, getAllPlayersHandler } = require("./player.controller");
const { protect, authorize } = require("../../middlewares/auth.middleware");
const upload = require("../../middlewares/upload.middleware");

router.get("/", getAllPlayersHandler);
router.post("/", protect, authorize("admin"), upload.single("image"), createPlayerHandler);

module.exports = router;