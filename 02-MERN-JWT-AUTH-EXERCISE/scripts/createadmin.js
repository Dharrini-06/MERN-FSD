
require("dotenv").config();

const mongoose = require("mongoose");
const User = require("../model/userSchema");

const REQUIRED_VARS = [
    "MONGO_URI",
    "ADMIN_NAME",
    "ADMIN_EMAIL",
    "ADMIN_PASSWORD",
    "ADMIN_AGE"
];

const createAdmin = async () => {
    // Check environment variables
    const missing = REQUIRED_VARS.filter(
        (key) => !process.env[key]
    );

    if (missing.length > 0) {
        console.error(
            "Missing environment variables: " +
            missing.join(", ")
        );
        process.exit(1);
    }

    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGO_URI);

        console.log("Connected to MongoDB");

        // Check whether ADMIN already exists
        const existingAdmin = await User.findOne({
            role: "ADMIN"
        });

        if (existingAdmin) {
            console.log(
                "An ADMIN already exists: " + existingAdmin.email
            );

            console.log("No new admin was created.");

            await mongoose.disconnect();
            process.exit(0);
        }

        // Create ADMIN account
        const admin = new User({
            name: process.env.ADMIN_NAME,
            email: process.env.ADMIN_EMAIL,
            password: process.env.ADMIN_PASSWORD,
            age: Number(process.env.ADMIN_AGE),
            role: "ADMIN"
        });

        // Save admin
        // Password will be hashed by pre-save hook
        await admin.save();

        console.log(
            "Admin created successfully: " + admin.email
        );

        await mongoose.disconnect();
        process.exit(0);

    } catch (error) {
        if (error.code === 11000) {
            console.error("This email already exists.");
        } else if (error.name === "ValidationError") {
            console.error("Validation failed:");

            Object.values(error.errors).forEach((err) => {
                console.error("-", err.message);
            });
        } else {
            console.error(
                "Failed to create admin:",
                error.message
            );
        }

        await mongoose.disconnect();
        process.exit(1);
    }
};

createAdmin();
