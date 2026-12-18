const express = require("express");
const router = express.Router();
const { createPackHandler, getAllPacksHandler } = require("./pack.controller");
const { protect, authorize } = require("../../middlewares/auth.middleware");
const upload = require("../../middlewares/upload.middleware");

router.get("/", getAllPacksHandler);
router.post("/", protect, authorize("admin"), upload.single("coverImage"), createPackHandler);

module.exports = router;