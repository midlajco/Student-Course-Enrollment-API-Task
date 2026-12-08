const express =require("express");

const router =express.Router();

const { RegisterUser,loginUser } =require("../controllers/authController")

router.post("/register",RegisterUser);
router.post("/login",loginUser);

module.exports =router;