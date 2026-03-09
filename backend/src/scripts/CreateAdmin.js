require("dotenv").config();
const mongoose = require("mongoose");
const User = require("../models/User.model");

async function createAdmin() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const exists = await User.findOne({ role: "admin" });

    if (exists) {
      console.log("Admin already exists");
      process.exit();
    }

    const admin = await User.create({
      fullName: "System Admin",
      email: "admin@cradvocatesllp.co.ke",
      password: "Admin123!",
      role: "admin",
    });

    console.log("Admin created:");
    console.log(admin.email);

    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
}

createAdmin();