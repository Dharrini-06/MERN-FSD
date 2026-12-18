const authServices = require("../service/authServices");
const generateToken = require("../utils/generateToken");
const cookieOptions = { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", maxAge: 24*60*60*1000, path: "/" };
const safe = user => { const obj = user.toObject ? user.toObject() : { ...user }; delete obj.password; return obj; };
const register = async (req,res,next) => { try { const user = await authServices.registerUser(req.body); res.status(201).json({ success:true, message:"User registered successfully", data:safe(user) }); } catch(e){ next(e); } };
const login = async (req,res,next) => { try { const { email,password } = req.body || {}; if(!email || !password) return res.status(400).json({success:false,message:"Email and password are required"}); const user=await authServices.loginUser(email,password); res.cookie("token",generateToken(user._id),cookieOptions); res.status(200).json({success:true,message:"Login successful",data:safe(user)}); } catch(e){next(e);} };
const logout = (req,res) => { res.clearCookie("token",cookieOptions); res.status(200).json({success:true,message:"Logged out successfully"}); };
const getMe = (req,res) => res.status(200).json({success:true,data:safe(req.user)});
module.exports = { register,login,logout,getMe };
