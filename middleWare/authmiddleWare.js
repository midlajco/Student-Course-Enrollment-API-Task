const jwt  =require("jsonwebtoken");

const protect =(req,res,next) => {
    try{
        const authHeader =req.headers.authorization;

        if(!authHeader){
             return res.status(401).json({
                success: false,
                message: "Not authorized, token missing"
            });
        }
            
        const token = authHeader.split(" ")[1];

        const decoded =jwt.verify(
            token,
            process.env.JWT_ACCESS_SECRET
        )

        req.user=decoded;
        next()
    }
    
    catch(error){
       return res.status(401).json({
        success:false,
        message:"Not authorized , invalid or expired token"
       })

    }
}

module.exports ={protect}