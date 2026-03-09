const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    fullName: String,
    email: String,
    phone: String,
    legalMatter: String,
    meetingType: {
      type: String,
      enum: ["zoom", "google_meet", "teams", "skype"],
    },
    meetingLink: String,
    date: Date,
    status: {
      type: String,
      enum: ["scheduled", "completed", "cancelled"],
      default: "scheduled",
    },

    lawyer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Booking", bookingSchema);



  