const errorMiddleware = (err,req,res,next) => {
 let status=err.statusCode||500, message=err.message||"Internal server error", errors;
 if(err.name==="ValidationError"){status=400;message="Validation failed";errors=Object.values(err.errors).map(e=>e.message);}
 else if(err.code===11000){status=409;message="Email already exists";}
 else if(err.name==="CastError"){status=400;message="Invalid user id";}
 else if(err.name==="JsonWebTokenError"){status=401;message="Invalid token";}
 else if(err.name==="TokenExpiredError"){status=401;message="Token expired, please login again";}
 if(status===500)message="Internal server error";
 const body={success:false,message};if(errors)body.errors=errors;res.status(status).json(body);
};
const notFoundMiddleware=(req,res,next)=>{const e=new Error("Route not found");e.statusCode=404;next(e);};
module.exports={errorMiddleware,notFoundMiddleware};
