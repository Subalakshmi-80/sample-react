const Quiz = require("../models/Quiz");


exports.analytics = async (req, res) => {
  const quizzes = await Quiz.find({ user: req.user._id });

  const total = quizzes.length;
  const avg =
    quizzes.reduce((a, b) => a + b.score, 0) / total || 0;

  const accuracy = (avg / 5) * 100;

  res.json({
    total,
    avgScore: avg,
    accuracy
  });
};