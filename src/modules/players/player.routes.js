const express = require("express");
const router = express.Router();
const { createPlayerHandler, getAllPlayersHandler, updatePlayerHandler, togglePublishHandler, toggleDisableHandler } = require("./player.controller");
const { protect, authorize } = require("../../middlewares/auth.middleware");
const upload = require("../../middlewares/upload.middleware");

router.get("/", getAllPlayersHandler);
router.post("/", protect, authorize("admin"), upload.single("image"), createPlayerHandler);
router.patch("/:id", protect, authorize("admin"), updatePlayerHandler);
router.post("/:id/publish", protect, authorize("admin"), togglePublishHandler);
router.patch("/:id/disable", protect, authorize("admin"), toggleDisableHandler);

module.exports = router;