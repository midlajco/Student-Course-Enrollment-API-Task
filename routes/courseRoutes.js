const express =require("express");

const router =express.Router();

const {
      createCourse,
  getCourseById,
  getAllcourses,
  updateCourse,
  deleteCourse,
} =require("../controllers/courseController");

const {protect} =require("../middleWare/authmiddleWare");
const {authorizeRoles} =require("../middleWare/roleMiddleware");

//admin -create course 
router.post( "/",protect,authorizeRoles("admin"),createCourse)

//both -view all
router.get("/",protect,authorizeRoles("admin","student"),getAllcourses)

//both-view one
router.get("/:id",protect,authorizeRoles("admin","student"),getCourseById);

//admin-update
router.put("/:id",protect,authorizeRoles("admin"),updateCourse);

//admin -delete
router.delete("/:id",protect,authorizeRoles("admin"),deleteCourse)

module.exports=router