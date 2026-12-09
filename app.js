const express = require("express");

const app = express();

// Middleware
app.use(express.json());
const authRoutes = require("./routes/authRoute");
const courseRoutes = require("./routes/courseRoutes");
const enrollmentRoutes = require("./routes/enrollmentRoutes");
// Test route

app.use("/api/auth/", authRoutes);
app.use("/api/courses/", courseRoutes);
app.use("/api/enrollments", enrollmentRoutes);

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Course Enrollment API is running",
  });
});

module.exports = app;
