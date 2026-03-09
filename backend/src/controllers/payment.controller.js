const paystack = require("../config/paystack");
const Payment = require("../models/Payment.model");
const { v4: uuidv4 } = require("uuid");

exports.initializePayment = async (req, res) => {
  try {
    const { amount, purpose } = req.body;

    const reference = uuidv4();

    const response = await paystack.post("/transaction/initialize", {
      email: req.user.email,
      amount: amount * 100,
      reference,
      callback_url: process.env.PAYSTACK_CALLBACK_URL,
      metadata: {
        userId: req.user.id,
        purpose,
      },
    });

    await Payment.create({
      user: req.user.id,
      reference,
      amount,
      purpose,
      status: "pending",
    });

    res.json(response.data.data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.verifyPayment = async (req, res) => {
  try {
    const { reference } = req.params;

    const response = await paystack.get(
      `/transaction/verify/${reference}`
    );

    if (response.data.data.status === "success") {
      await Payment.findOneAndUpdate(
        { reference },
        { status: "success" }
      );
    }

    res.json(response.data.data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.getAllPayments = async (req, res) => {
  try {
    const payments = await Payment.find().populate("user", "name email");
    res.json(payments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}