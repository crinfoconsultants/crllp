const User = require("../models/User.model");
const Booking = require("../models/Booking.model");
const Payment = require("../models/Payment.model");



exports.createStaff = async (req, res) => {
  try {
    const { fullName, email, password, role } = req.body;

    if (!["admin", "lawyer"].includes(role)) {
      return res.status(400).json({ message: "Invalid role" });
    }

    const exists = await User.findOne({ email });
    if (exists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const user = await User.create({
      fullName,
      email,
      password,
      role,
    });

    res.status(201).json({
      message: "Staff created successfully",
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllUsers = async (req, res) => {
  const users = await User.find().select("-password");
  res.json(users);
};




exports.getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalClients = await User.countDocuments({ role: "client" });
    const totalLawyers = await User.countDocuments({ role: "lawyer" });

    const totalBookings = await Booking.countDocuments();

    const payments = await Payment.find({ status: "success" });
    const totalRevenue = payments.reduce(
      (sum, p) => sum + p.amount,
      0
    );

    res.json({
      totalUsers,
      totalClients,
      totalLawyers,
      totalBookings,
      totalRevenue,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};




exports.getAllBookings = async (req, res) => {
  const bookings = await Booking.find()
    .populate("user", "fullName email")
    .populate("lawyer", "fullName email");
  res.json(bookings);
};

exports.assignLawyer = async (req, res) => {
  const { bookingId, lawyerId } = req.body;

  const lawyer = await User.findOne({
    _id: lawyerId,
    role: "lawyer",
  });

  if (!lawyer)
    return res.status(400).json({ message: "Invalid lawyer" });

  const booking = await Booking.findByIdAndUpdate(
    bookingId,
    { lawyer: lawyerId },
    { new: true }
  );

  res.json(booking);
};

exports.updateBookingStatus = async (req, res) => {
  const { bookingId, status } = req.body;

  const booking = await Booking.findByIdAndUpdate(
    bookingId,
    { status },
    { new: true }
  );

  res.json(booking);
};



exports.getAllPayments = async (req, res) => {
  const payments = await Payment.find()
    .populate("user", "fullName email role")
    .sort({ createdAt: -1 });

  res.json(payments);
};

exports.getPaymentSummary = async (req, res) => {
  const payments = await Payment.find({ status: "success" });

  const totalRevenue = payments.reduce(
    (sum, p) => sum + p.amount,
    0
  );

  res.json({
    totalRevenue,
    totalTransactions: payments.length,
  });
};
