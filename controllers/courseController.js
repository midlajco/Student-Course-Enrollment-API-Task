const Course = require("../models/course");

const createCourse = async (req, res) => {
  try {
    const { title, description, instructor, duration, tags } = req.body;

    if (!title || !description || !instructor || duration === undefined) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required course fields",
      });
    }

    const course = await Course.create({
      title,
      description,
      instructor,
      duration,
      tags,
    });

    return res.status(201).json({
      success: true,
      message: "Course created successfully",
      course,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

const getAllcourses = async (req, res) => {
  try {
    const { search, instructor, tag, sort, order, page, limit } = req.query;

    const skip = (Number(page || 1) - 1) * Number(limit || 10);

    const courses = await Course.find({
      title: { $regex: search || "", $options: "i" },
      ...(instructor ? { instructor } : {}),
      ...(tag ? { tags: tag } : {}),
    })
      .sort({
        [sort || "createdAt"]: order === "asc" ? 1 : -1,
      })
      .skip(skip)
      .limit(Number(limit || 10));

    const total = await Course.countDocuments({
      title: { $regex: search || "", $options: "i" },
      ...(instructor ? { instructor } : {}),
      ...(tag ? { tags: tag } : {}),
    });

    return res.status(200).json({
      success: true,
      count: courses.length,
      total,
      page:Number(page || 1),
      totalPages:Math.ceil(total/Number(limit|| 10)),
      courses,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "server error while fetching couses",
    });
  }
};
// Get Single Course
const getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    return res.status(200).json({
      success: true,
      course,
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid course ID",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Server error while fetching course",
    });
  }
};
const updateCourse = async (req, res) => {
  try {
    const allowedFields = [
      "title",
      "description",
      "instructor",
      "duration",
      "tags",
    ];

    const updated = {};

    for (let field of allowedFields) {
      if (req.body[field] !== undefined) {
        updated[field] = req.body[field];
      }
    }

    if (Object.keys(updated).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid fields provided for update",
      });
    }

    const course = await Course.findByIdAndUpdate(req.params.id, updated, {
      new: true,
      runValidators: true,
    });

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Course updated successfully",
      course,
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid course ID",
      });
    }

    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Server error while updating course",
    });
  }
};
const deleteCourse = async (req, res) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Course deleted successfully",
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid course ID",
      });
    }
    return res.status(500).json({
      success: false,
      message: "Server error while deleting course",
    });
  }
};

module.exports = {
  createCourse,
  getCourseById,
  getAllcourses,
  updateCourse,
  deleteCourse,
};
