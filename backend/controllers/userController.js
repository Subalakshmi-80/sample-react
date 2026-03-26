const User = require("../models/User");
const Document = require("../models/Document"); // ✅ import Document
const bcrypt = require("bcryptjs");

exports.getProfile = async (req, res) => {
  const user = await User.findById(req.user.id).select("-password");
  res.json(user);
};

exports.updateProfile = async (req, res) => {
  const { name, email } = req.body;

  const user = await User.findByIdAndUpdate(
    req.user.id,
    { name, email },
    { new: true }
  );

  res.json(user);
};

exports.changePassword = async (req, res) => {
  const { password } = req.body;

  const hashed = await bcrypt.hash(password, 10);

  await User.findByIdAndUpdate(req.user.id, { password: hashed });

  res.json({ message: "Password updated" });
};

exports.updateLanguage = async (req, res) => {
  const { language } = req.body;

  const user = await User.findByIdAndUpdate(
    req.user.id,
    { language },
    { new: true }
  );

  res.json(user);
};

// ✅ Corrected dashboard controller
exports.dashboard = async (req, res) => {
  try {
    // Fetch user details (exclude password)
    const user = await User.findById(req.user.id).select("-password");

    // Count documents for the user
    const documentsCount = await Document.countDocuments({ user: req.user.id });

    // Placeholder for quizzes / flashcards
    res.json({
      user,
      documentsCount,
      quizzesTaken: 0,
      quizAccuracy: 0,
      flashcards: 0,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};