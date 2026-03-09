const Booking = require("../models/Booking.model");

exports.getMyBookings = async (req, res) => {

  const bookings = await Booking.find({
    lawyer: req.user.id
  })
  .populate("user", "fullName email")
  .sort({ date: 1 });

  res.json(bookings);
};


exports.updateBookingStatus = async (req, res) => {

  try {

    const { bookingId, status } = req.body;

    const booking = await Booking.findOne({
      _id: bookingId,
      lawyer: req.user.id
    });

    if (!booking) {
      return res.status(404).json({
        message: "Booking not found"
      });
    }

    booking.status = status;

    await booking.save();

    res.json({
      message: "Booking updated",
      booking
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};


exports.getLawyerStats = async (req, res) => {

  try {

    const totalBookings = await Booking.countDocuments({
      lawyer: req.user.id
    });

    const pendingBookings = await Booking.countDocuments({
      lawyer: req.user.id,
      status: "pending"
    });

    const completedBookings = await Booking.countDocuments({
      lawyer: req.user.id,
      status: "completed"
    });

    res.json({
      totalBookings,
      pendingBookings,
      completedBookings
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};