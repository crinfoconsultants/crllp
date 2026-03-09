const express = require("express");
const auth = require("../middlewares/auth.middleware");
const role = require("../middlewares/role.middleware");
const { getDashboardStats } = require("../controllers/admin.controller");
const {
  createStaff,
  getAllUsers,
} = require("../controllers/admin.controller");

const router = express.Router();

// Only admins
router.post("/users", auth, role("admin"), createStaff);
router.get("/users", auth, role("admin"), getAllUsers);
router.get(
  "/stats",
  auth,
  role("admin"),
  getDashboardStats
);

const {
  getAllBookings,
  assignLawyer,
  updateBookingStatus
} = require("../controllers/admin.controller");

router.get("/bookings", auth, role("admin"), getAllBookings);

router.post("/bookings/assign", auth, role("admin"), assignLawyer);

router.post("/bookings/status", auth, role("admin"), updateBookingStatus);



const {
  getAllPayments,
  getPaymentSummary,
} = require("../controllers/admin.controller");

router.get("/payments", auth, role("admin"), getAllPayments);
router.get("/payments/summary", auth, role("admin"), getPaymentSummary);


module.exports = router;





