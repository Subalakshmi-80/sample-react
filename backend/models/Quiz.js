const mongoose = require("mongoose");

const quizSchema = new mongoose.Schema({
  user: mongoose.Schema.Types.ObjectId,
  questions: Array,
  score: Number
}, { timestamps: true });

module.exports = mongoose.model("Quiz", quizSchema);