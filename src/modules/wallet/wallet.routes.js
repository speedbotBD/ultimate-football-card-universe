const express = require("express");
const router = express.Router();
const { getWalletHandler, getTransactionsHandler } = require("./wallet.controller");
const { protect } = require("../../middlewares/auth.middleware");

router.get("/", protect, getWalletHandler);
router.get("/transactions", protect, getTransactionsHandler);

module.exports = router;