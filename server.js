require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const roomsRouter = require("./routes/rooms");
const bookingsRouter = require("./routes/bookings");
const notFound = require("./middlewares/notFound");
const errorHandler = require("./middlewares/errorHandler");

// Database se pul (connection) banana
connectDB();
const app = express();

app.use(cors());
app.use(express.json());

// Routes (Dukaan ke counters)
app.use("/api/rooms", roomsRouter);
app.use("/api/bookings", bookingsRouter);

// Agar koi galat link dale toh errors yahan aayengi
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Hotel Server is running on http://localhost:${PORT}`);
});
