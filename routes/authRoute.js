const express =require("express");

const router =express.Router();

const { RegisterUser,loginUser,refreshAccessToken,updateProfile } =require("../controllers/authController");
const {authorizeRoles} =require("../middleWare/roleMiddleware");
const { protect } = require("../middleWare/authmiddleWare");

router.post("/register",RegisterUser);
router.post("/login",loginUser);
router.post("/refresh",refreshAccessToken);
router.put("/profile",protect,updateProfile);

router.get("/admintest",protect,authorizeRoles("admin"),(req,res)=>{
    res.status(200).json({
        success:true,
        message:"Welcome Admin"
    })
})
router.get("/studentTest",protect,authorizeRoles("student"),(req,res)=>{
    res.status(200).json({
        success:true,
        message:"Welcome student"
    })
})

module.exports =router;