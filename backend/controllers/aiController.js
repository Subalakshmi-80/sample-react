const { generateAI } = require("../config/gemini");
const Document = require("../models/Document");
const { buildPrompt } = require("../utils/promptBuilder");

exports.ask = async (req, res) => {
  const doc = await Document.findById(req.body.docId);

  const prompt = buildPrompt(
    "Answer question",
    doc.text,
    req.user.language,
    `Question: ${req.body.question}`
  );

  const result = await generateAI(prompt);
  res.json({ answer: result });
};

exports.notes = async (req, res) => {
  const doc = await Document.findById(req.body.docId);
  const result = await generateAI(buildPrompt("Notes", doc.text, req.user.language));
  res.json({ notes: result });
};

exports.summary = async (req, res) => {
  const doc = await Document.findById(req.body.docId);
  const result = await generateAI(buildPrompt("Summary", doc.text, req.user.language));
  res.json({ summary: result });
};

exports.quiz = async (req, res) => {
  const doc = await Document.findById(req.body.docId);
  const result = await generateAI(buildPrompt("MCQ Quiz", doc.text, req.user.language));
  res.json({ quiz: result });
};

exports.flashcards = async (req, res) => {
  const doc = await Document.findById(req.body.docId);
  const result = await generateAI(buildPrompt("Flashcards", doc.text, req.user.language));
  res.json({ flashcards: result });
};

exports.plan = async (req, res) => {
  const doc = await Document.findById(req.body.docId);
  const result = await generateAI(buildPrompt("Study Plan", doc.text, req.user.language));
  res.json({ plan: result });
};
exports.explain = async (req, res) => {
  const doc = await Document.findById(req.body.docId);

  const result = await generateAI(
    buildPrompt(
      "Explain concepts simply",
      doc.text,
      req.user.language
    )
  );

  res.json({ explanation: result });
};
exports.mindmap = async (req, res) => {
  const doc = await Document.findById(req.body.docId);

  const result = await generateAI(
    buildPrompt(
      "Create a structured mindmap",
      doc.text,
      req.user.language
    )
  );

  res.json({ mindmap: result });
};
exports.quizExplanation = async (req, res) => {
  const result = await generateAI(
    `Explain why this answer is correct: ${req.body.answer}`
  );

  res.json({ explanation: result });
};
exports.adaptiveQuiz = async (req, res) => {
  const level = req.body.score > 3 ? "hard" : "easy";

  const doc = await Document.findById(req.body.docId);

  const result = await generateAI(
    buildPrompt(
      `Generate ${level} difficulty quiz`,
      doc.text,
      req.user.language
    )
  );

  res.json({ quiz: result });
};

exports.recommend = async (req, res) => {
  const result = await generateAI(
    "Suggest topics to improve based on weak performance"
  );

  res.json({ suggestions: result });
};