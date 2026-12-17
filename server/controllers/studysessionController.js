
const User = require("../models/userModel");
const StudySession = require("../models/StudySession");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// REGISTER USER
const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    const existingUser = await User.findOne({
      email: email.toLowerCase()
    });

    if (existingUser) {
      return res.status(409).json({
        message: "Email already registered"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email: email.toLowerCase(),
      password: hashedPassword
    });

    res.status(201).json({
      message: "User registered successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// LOGIN USER
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({
      email: email.toLowerCase()
    });

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      {
        expiresIn: process.env.JWT_EXPIRES_IN || "1d"
      }
    );

    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// ADD STUDY SESSION
const addStudySession = async (req, res) => {
  try {
    const {
      subject,
      topic,
      studyDate,
      duration,
      reminderTime
    } = req.body;

    if (
      !subject ||
      !topic ||
      !studyDate ||
      !duration ||
      !reminderTime
    ) {
      return res.status(400).json({
        message: "All fields are required"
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
      message: "Study session added successfully",
      session
    });

  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
};


// VIEW ALL STUDY SESSIONS
const getStudySessions = async (req, res) => {
  try {
    const sessions = await StudySession.find({
      user: req.userId
    }).sort({
      studyDate: 1,
      reminderTime: 1
    });

    res.status(200).json({
      count: sessions.length,
      sessions
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// VIEW SINGLE STUDY SESSION
const getStudySessionById = async (req, res) => {
  try {
    const session = await StudySession.findOne({
      _id: req.params.id,
      user: req.userId
    });

    if (!session) {
      return res.status(404).json({
        message: "Study session not found"
      });
    }

    res.status(200).json(session);

  } catch (error) {
    res.status(400).json({
      message: "Invalid session ID"
    });
  }
};


// EDIT STUDY SESSION
const updateStudySession = async (req, res) => {
  try {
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
        message: "No valid fields provided"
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
        message: "Study session not found"
      });
    }

    res.status(200).json({
      message: "Study session updated successfully",
      session
    });

  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
};


// DELETE STUDY SESSION
const deleteStudySession = async (req, res) => {
  try {
    const session = await StudySession.findOneAndDelete({
      _id: req.params.id,
      user: req.userId
    });

    if (!session) {
      return res.status(404).json({
        message: "Study session not found"
      });
    }

    res.status(200).json({
      message: "Study session deleted successfully"
    });

  } catch (error) {
    res.status(400).json({
      message: "Invalid session ID"
    });
  }
};


module.exports = {
  registerUser,
  loginUser,
  addStudySession,
  getStudySessions,
  getStudySessionById,
  updateStudySession,
  deleteStudySession
};
