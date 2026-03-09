const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    reference: String,
    amount: Number, // KES
    status: {
      type: String,
      enum: ["pending", "success", "failed"],
      default: "pending",
    },
    purpose: String,
    gateway: { type: String, default: "paystack" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Payment", paymentSchema);
