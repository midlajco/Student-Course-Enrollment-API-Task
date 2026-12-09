const Enrollment = require("../models/Enrollment");
const Course = require("../models/course");

const enrollCourse = async (req, res) => {
  try {
    const { courseId } = req.body;

    if (!courseId) {
      return res.status(400).json({
        success: false,
        message: "Course ID is required",
      });
    }

    const course = await Course.findById(courseId);

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    const existingEnrollment = await Enrollment.findOne({
      userId: req.user.id,
      courseId,
    });

    if (existingEnrollment) {
      return res.status(409).json({
        success: false,
        message: "Already enrolled in this course",
      });
    }

    const enrollment = await Enrollment.create({
      userId: req.user.id,
      courseId,
    });

    return res.status(201).json({
      success: true,
      message: "Enrolled successfully",
      enrollment,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Already enrolled in this course",
      });
    }

    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid course ID",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Server error during enrollment",
    });
  }
};

const getMyEnrollments =async (req,res) => {
    try{
        const enrollments =await Enrollment.find({
            userId : req.user.id
        }).populate("courseId","title description instructor duration tags")

        return res.status(200).json({
            success:true,
            count:enrollments.length,
            enrollments
        })
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: "Server error while fetching enrollments"
        });
    }
}

module.exports ={
    enrollCourse,
    getMyEnrollments
}

