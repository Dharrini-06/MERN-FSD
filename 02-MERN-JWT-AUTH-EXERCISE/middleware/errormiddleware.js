

const errorMiddleware = (err, req, res, next) => {

    let statusCode = err.statusCode || 500;
    let message = err.message || "Internal server error";
    let errors;

    // MONGOOSE VALIDATION ERROR
    if (err.name === "ValidationError") {
        statusCode = 400;
        message = "Validation failed";

        errors = Object.values(err.errors).map(
            (item) => item.message
        );
    }

    // DUPLICATE EMAIL ERROR
    else if (err.code === 11000) {
        statusCode = 409;
        message = "Email already exists";
    }

    // INVALID OBJECT ID
    else if (err.name === "CastError") {
        statusCode = 400;
        message = "Invalid user id";
    }

    // JWT EXPIRED ERROR
    else if (err.name === "TokenExpiredError") {
        statusCode = 401;
        message = "Token expired, please login again";
    }

    // JWT INVALID ERROR
    else if (err.name === "JsonWebTokenError") {
        statusCode = 401;
        message = "Invalid token";
    }

    // UNKNOWN SERVER ERROR
    if (statusCode >= 500) {
        statusCode = 500;
        message = "Internal server error";
    }

    // RESPONSE ALREADY SENT
    if (res.headersSent) {
        return next(err);
    }

    const response = {
        success: false,
        message: message
    };

    if (errors) {
        response.errors = errors;
    }

    return res.status(statusCode).json(response);
};

module.exports = errorMiddleware;
