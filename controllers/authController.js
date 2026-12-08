const e = require("express");
const User =require("../models/User");
const bcrypt =require("bcryptjs");

const RegisterUser =async (req,res) => {
    try{
        const {name,email,password} =req.body;

        if(!name || !email || !password) {
            return res.status(400).json({
                success:false,
                messege:"email,name,pass must"
            })
        }

         if (password.length < 8) {
            return res.status(400).json({
                success: false,
                message: "Password must be at least 8 characters"
            });
        }

         const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "Email already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password,12);

        const user =await User.create({
            name,
            email,
            password:hashedPassword
        });


         return res.status(201).json({
            success: true,
            message: "User registered successfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });
    }
    catch(error){
         console.error("Registration error:", error);

        return res.status(500).json({
            success: false,
            message: "Server error during registration"
        });
    
    }
}

module.exports ={RegisterUser}