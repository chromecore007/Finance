const jwt=require("jsonwebtoken");
module.exports=(req,res,next)=>{
    const token=req.headers.authorization;
    if(!token) return req.status(401).json({msg:"No token"});
    try{
        const decoded=jwt.verify(token,process.env.JWT_SECRET);
        req.user=decoded;
        next();
    }catch(err){
        res.status(401).json({msg:"Invaild token"});
    }
}