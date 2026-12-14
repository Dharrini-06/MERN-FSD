

const jwt = require("jsonwebtoken");
const User = require("../model/userschema");

// PROTECT MIDDLEWARE
const protect = async (req, res, next) => {
    try {
        // Read token from cookie
        const token = req.cookies?.token;

        if (!token) {
            const error = new Error("Not authorized, please login");
            error.statusCode = 401;
            throw error;
        }

        // Verify JWT token
        let decoded;

        try {
            decoded = jwt.verify(token, process.env.JWT_SECRET);
        } catch (jwtError) {
            if (jwtError.name === "TokenExpiredError") {
                const error = new Error("Token expired, please login again");
                error.statusCode = 401;
                throw error;
            }

            const error = new Error("Invalid token");
            error.statusCode = 401;
            throw error;
        }

        // Find user in database
        const user = await User.findById(decoded.id);

        if (!user) {
            const error = new Error("User no longer exists");
            error.statusCode = 401;
            throw error;
        }

        // Attach user details to request
        req.user = {
            _id: user._id,
            name: user.name,
            email: user.email,
            age: user.age,
            role: user.role,
            createdAt: user.createdAt,
            updatedAt: user.updatedAt
        };

        next();
    } catch (error) {
        next(error);
    }
};

// AUTHORIZE ROLES MIDDLEWARE
const authorizeRoles = (...roles) => {
    return (req, res, next) => {
        if (!req.user || !roles.includes(req.user.role)) {
            const error = new Error("Access denied: ADMIN role required");
            error.statusCode = 403;
            return next(error);
        }

        next();
    };
};

// OWN PROFILE OR ADMIN MIDDLEWARE
const ownProfileOrAdmin = (req, res, next) => {
    const isOwner =
        req.user &&
        req.user._id.toString() === req.params.id.toString();

    const isAdmin =
        req.user && req.user.role === "ADMIN";

    if (!isOwner && !isAdmin) {
        const error = new Error(
            "Access denied: you can only access your own profile"
        );
        error.statusCode = 403;
        return next(error);
    }

    next();
};

// EXPORT MIDDLEWARE
module.exports = {
    protect,
    authorizeRoles,
    ownProfileOrAdmin
};
