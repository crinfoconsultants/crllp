const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

const authRoutes = require("./routes/auth.routes");
const adminRoutes = require("./routes/admin.routes");
const paymentRoutes = require("./routes/payment.routes");
const bookingRoutes = require("./routes/booking.routes");
const productRoutes = require("./routes/product.routes");
const subscriptionRoutes = require("./routes/subscription.routes");
const lawyerRoutes = require("./routes/lawyer.routes");
const teamRoutes = require("./routes/team.routes");
const blogRoutes = require("./routes/blog.routes");


















const app = express();

app.use(cors());
app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());
app.use("/uploads",express.static("uploads"));

app.use("/api/auth", authRoutes);

app.use("/api/admin", adminRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/bookings", bookingRoutes);

app.use("/api/products", productRoutes);
app.use("/api/subscriptions",subscriptionRoutes);

app.use("/api/lawyer",lawyerRoutes);
app.use("/api/blogs",blogRoutes);



app.use("/api/team",teamRoutes);

app.get("/", (req, res) => {
  res.send("CR Advocates API running");
});

module.exports = app;
