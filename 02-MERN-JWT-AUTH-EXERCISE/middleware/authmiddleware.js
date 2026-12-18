const jwt=require("jsonwebtoken");
const User=require("../model/userSchema");
const protect=async(req,res,next)=>{try{const token=req.cookies?.token;if(!token){const e=new Error("Not authorized, please login");e.statusCode=401;throw e;}let decoded;try{decoded=jwt.verify(token,process.env.JWT_SECRET);}catch(err){const e=new Error(err.name==="TokenExpiredError"?"Token expired, please login again":"Invalid token");e.statusCode=401;throw e;}const user=await User.findById(decoded.id).select("-password");if(!user){const e=new Error("User no longer exists");e.statusCode=401;throw e;}req.user=user;next();}catch(e){next(e);}};
const authorizeRoles=(...roles)=>(req,res,next)=>roles.includes(req.user.role)?next():next(Object.assign(new Error("Access denied: ADMIN role required"),{statusCode:403}));
const ownProfileOrAdmin=(req,res,next)=>{if(req.user._id.toString()===req.params.id||req.user.role==="ADMIN")return next();next(Object.assign(new Error("Access denied: you can only access your own profile"),{statusCode:403}));};
module.exports={protect,authorizeRoles,ownProfileOrAdmin};
