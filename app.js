const express = require("express");

const app = express();

// Middleware
app.use(express.json());
const authRoutes = require("./routes/authRoute");
const courseRoutes = require("./routes/courseRoutes");
// Test route

app.use("/api/auth/", authRoutes);
app.use("/api/courses/", courseRoutes);

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Course Enrollment API is running",
  });
});

module.exports = app;
