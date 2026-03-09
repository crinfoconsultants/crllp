const express = require("express");
const auth = require("../middlewares/auth.middleware");
const { subscribe } = require("../controllers/subscription.controller");

const router = express.Router();

router.post("/subscribe",auth,subscribe);

module.exports = router;