const express = require("express");
const auth = require("../middlewares/auth.middleware");
const role = require("../middlewares/role.middleware");

const {
getMyBookings, 
updateBookingStatus,
getLawyerStats
} = require("../controllers/lawyer.controller");

const router = express.Router();

router.get(
"/bookings",
auth,
role("lawyer"),
getMyBookings
);
    
router.get(
"/stats",
auth,
role("lawyer"),
getLawyerStats
);

router.put(
"/booking/status",
auth,
role("lawyer"),
updateBookingStatus
);

module.exports = router;