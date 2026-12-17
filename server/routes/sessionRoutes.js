
const express = require("express");
const mongoose = require("mongoose");
const StudySession = require("../models/StudySession");
const User = require("../models/userModel");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

// All routes below require authentication
router.use(auth);

// GET STUDY SESSIONS BY EMAIL
router.get("/by-email", async (req, res) => {

  console.log("BY EMAIL ROUTE WORKING");

  try {
    const { email } = req.query;

    if (!email) {
      return res.status(400).json({
        message: "Email is required"
      });
    }

    const user = await User.findOne({
      email: email.trim().toLowerCase()
    });

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    // Only allow users to view their own sessions
    if (user._id.toString() !== req.userId.toString()) {
      return res.status(403).json({
        message: "You are not allowed to view this user's sessions"
      });
    }

    const sessions = await StudySession.find({
      user: user._id
    }).sort({
      studyDate: 1,
      reminderTime: 1
    });

    res.status(200).json({
      message: "Sessions fetched successfully",
      email: user.email,
      count: sessions.length,
      sessions
    });

  } catch (error) {
    res.status(500).json({
      message: "Unable to fetch sessions",
      error: error.message
    });
  }
});

// GET ALL STUDY SESSIONS
router.get("/", async (req, res) => {
  try {
    const sessions = await StudySession.find({
      user: req.userId
    }).sort({
      studyDate: 1,
      reminderTime: 1
    });

    res.status(200).json({
      message: "Study sessions fetched successfully",
      count: sessions.length,
      sessions
    });

  } catch (error) {
    res.status(500).json({
      message: "Unable to fetch sessions",
      error: error.message
    });
  }
});

// CREATE NEW STUDY SESSION
router.post("/", async (req, res) => {
  try {
    const {
      subject,
      topic,
      studyDate,
      duration,
      reminderTime
    } = req.body;

    // Validate required fields
    if (!subject || !topic || !studyDate || !duration || !reminderTime) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    if (duration <= 0) {
      return res.status(400).json({
        message: "Duration must be greater than zero"
      });
    }

    const session = await StudySession.create({
      subject,
      topic,
      studyDate,
      duration,
      reminderTime,
      user: req.userId
    });

    res.status(201).json({
      message: "Study session created successfully",
      session
    });

  } catch (error) {
    res.status(400).json({
      message: "Invalid session details",
      error: error.message
    });
  }
});

// GET SINGLE STUDY SESSION
router.get("/:id", async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: "Invalid session ID"
      });
    }

    const session = await StudySession.findOne({
      _id: req.params.id,
      user: req.userId
    });

    if (!session) {
      return res.status(404).json({
        message: "Session not found"
      });
    }

    res.status(200).json(session);

  } catch (error) {
    res.status(500).json({
      message: "Unable to fetch session",
      error: error.message
    });
  }
});

// UPDATE STUDY SESSION
router.put("/:id", async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: "Invalid session ID"
      });
    }

    const allowedFields = [
      "subject",
      "topic",
      "studyDate",
      "duration",
      "reminderTime",
      "status"
    ];

    const updates = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        message: "Please provide at least one field to update"
      });
    }

    if (updates.duration !== undefined && updates.duration <= 0) {
      return res.status(400).json({
        message: "Duration must be greater than zero"
      });
    }

    const session = await StudySession.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.userId
      },
      updates,
      {
        new: true,
        runValidators: true
      }
    );

    if (!session) {
      return res.status(404).json({
        message: "Session not found"
      });
    }

    res.status(200).json({
      message: "Study session updated successfully",
      session
    });

  } catch (error) {
    res.status(400).json({
      message: "Unable to update session",
      error: error.message
    });
  }
});

// DELETE STUDY SESSION
router.delete("/:id", async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: "Invalid session ID"
      });
    }

    const session = await StudySession.findOneAndDelete({
      _id: req.params.id,
      user: req.userId
    });

    if (!session) {
      return res.status(404).json({
        message: "Session not found"
      });
    }

    res.status(200).json({
      message: "Study session deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: "Unable to delete session",
      error: error.message
    });
  }
});

module.exports = router;
