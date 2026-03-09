const express = require("express");
const auth = require("../middlewares/auth.middleware");
const {
  createBooking,
  getMyBookings,
} = require("../controllers/booking.controller");

const router = express.Router();

router.post("/", auth, createBooking);
router.get("/me", auth, getMyBookings);

module.exports = router;
