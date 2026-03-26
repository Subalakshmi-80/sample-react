const Quiz = require("../models/Quiz");

exports.submit = async (req, res) => {
  let score = 0;
  let result = [];

  req.body.questions.forEach((q, i) => {
    const correct = q.correctAnswer === req.body.answers[i];

    if (correct) score++;

    result.push({
      question: q.question,
      correctAnswer: q.correctAnswer,
      userAnswer: req.body.answers[i],
      isCorrect: correct
    });
  });

  res.json({ score, result });
};
