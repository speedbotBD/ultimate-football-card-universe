const express = require("express");
const router = express.Router();
const { 
    createPackHandler, getAllPacksHandler, openPackHandler,
    updatePackHandler, togglePublishHandler, toggleDisableHandler 
} = require("./pack.controller");

const { protect, authorize } = require("../../middlewares/auth.middleware");
const upload = require("../../middlewares/upload.middleware");

router.get("/", getAllPacksHandler);
router.post("/", protect, authorize("admin"), upload.single("coverImage"), createPackHandler);
router.post("/:packId/open", protect, openPackHandler);
router.patch("/:id", protect, authorize("admin"), updatePackHandler);
router.post("/:id/publish", protect, authorize("admin"), togglePublishHandler);
router.patch("/:id/disable", protect, authorize("admin"), toggleDisableHandler);

module.exports = router;