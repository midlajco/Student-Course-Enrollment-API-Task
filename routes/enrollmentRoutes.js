const express =require("express");

const router =express.Router();

const {
    enrollCourse,
    getMyEnrollments
} =require("../controllers/enrollmentController")

const { protect  } =require("../middleWare/authmiddleWare");
const { authorizeRoles   } =require("../middleWare/roleMiddleware");

// Student enrolls in course
router.post(
    "/",
    protect,
    authorizeRoles("student"),
    enrollCourse
);

// Student views own enrollments
router.get(
    "/my-enrollments",
    protect,
    authorizeRoles("student"),
    getMyEnrollments
);

module.exports = router;

