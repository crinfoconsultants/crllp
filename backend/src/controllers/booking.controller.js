const Booking = require("../models/Booking.model");
const generateMeetingLink = require("../utils/generateMeetingLink");

exports.createBooking = async (req, res) => {
  try {
    const {
      fullName,
      email,
      phone,
      legalMatter,
      meetingType,
      date,
    } = req.body;

    const meetingLink = generateMeetingLink(meetingType);

    const booking = await Booking.create({
      user: req.user.id,
      fullName,
      email,
      phone,
      legalMatter,
      meetingType,
      meetingLink,
      date,
    });

    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getMyBookings = async (req, res) => {
  const bookings = await Booking.find({ user: req.user.id });
  res.json(bookings);
};
