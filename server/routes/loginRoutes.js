const express = require("express");
const router = express.Router();
const { registerUser, loginUser } = require("../controllers/studysessionController");

const authMiddleware = require("../middleware/authMiddleware");

// Register route
router.post("/register", registerUser);

// Login route
router.post("/login", loginUser);

module.exports = router;