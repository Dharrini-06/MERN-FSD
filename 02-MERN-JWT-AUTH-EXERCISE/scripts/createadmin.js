
require("dotenv").config();

const mongoose = require("mongoose");
const User = require("../model/userschema");

const createAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB connected successfully");

        const existingAdmin = await User.findOne({
            role: "ADMIN"
        });

        if (existingAdmin) {
            console.log("ADMIN already exists:", existingAdmin.email);
            return;
        }

        const admin = new User({
            name: process.env.ADMIN_NAME,
            email: process.env.ADMIN_EMAIL,
            password: process.env.ADMIN_PASSWORD,
            age: Number(process.env.ADMIN_AGE),
            role: "ADMIN"
        });

        await admin.save();

        console.log("Admin created successfully:", admin.email);

    } catch (error) {
        console.error("Admin creation failed:", error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
};

createAdmin();
