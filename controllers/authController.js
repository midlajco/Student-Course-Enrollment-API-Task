const e = require("express");
const User =require("../models/User");
const bcrypt =require("bcryptjs");
const jwt = require("jsonwebtoken");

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

const loginUser =async (req,res)=>{
    try{
        const {email,password} =req.body;

         if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please provide email and password"
            });
        }
        
        const user =await User.findOne({email})
           .select("+password")

       
         if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }  
        
        const isMatch =await bcrypt.compare(
            password,
            user.password
        )
        
         if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }
       
         // 4. Generate access token

        const accessToken =jwt.sign(
            {
                id:user._id,
                role:user.role
            },
            process.env.JWT_ACCESS_SECRET,
            {
                expiresIn:"15m"
            }
        );

          // 5. Generate refresh token
        const refreshToken = jwt.sign(
            {
                id: user._id
            },
            process.env.JWT_REFRESH_SECRET,
            {
                expiresIn: "7d"
            }
        );

         return res.status(200).json({
            success: true,
            message: "Login successful",
            accessToken,
            refreshToken,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });



    }
    catch(error){

        console.error("Login error:", error);

        return res.status(500).json({
            success: false,
            message: "Server error during login"
        });

    }
}

module.exports ={RegisterUser,loginUser}