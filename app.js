const express = require("express");

const app = express();

// Middleware
app.use(express.json());
const authRoutes =require("./routes/authRoute")
// Test route

app.use("/api/auth/",authRoutes)
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Course Enrollment API is running"
    });
});

module.exports = app;