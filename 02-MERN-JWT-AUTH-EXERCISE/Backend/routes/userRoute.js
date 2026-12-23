const express = require("express");
const router = express.Router();

const User = require("../model/userSchema");
const protect = require("../middleware/authMiddleware");

router.get("/me", protect, async (req, res, next) => {
  try {
    res.status(200).json({
      success: true,
      data: req.user
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;