const express = require("express");
const router = express.Router();
const {
    getCollectionHandler,
    getCardHandler,
    releaseCardHandler,
    upgradeCardHandler,
} = require("./collection.controller");
const { protect } = require("../../middlewares/auth.middleware");

router.get("/", protect, getCollectionHandler);
router.get("/:id", protect, getCardHandler);
router.post("/:id/release", protect, releaseCardHandler);
router.post("/:id/upgrade", protect, upgradeCardHandler);

module.exports = router;