const express =require("express");

const router =express.Router();

const { RegisterUser,loginUser,refreshAccessToken } =require("../controllers/authController")

router.post("/register",RegisterUser);
router.post("/login",loginUser);
router.post("/refresh",refreshAccessToken);

module.exports =router;