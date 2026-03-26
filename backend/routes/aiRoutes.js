const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const ai = require("../controllers/aiController");

router.post("/ask", auth, ai.ask);
router.post("/notes", auth, ai.notes);
router.post("/summary", auth, ai.summary);
router.post("/quiz", auth, ai.quiz);
router.post("/flashcards", auth, ai.flashcards);
router.post("/plan", auth, ai.plan);
router.post("/explain", auth, ai.explain);
router.post("/mindmap", auth, ai.mindmap);
router.post("/quiz-explanation", auth, ai.quizExplanation);
router.post("/adaptive-quiz", auth, ai.adaptiveQuiz);
router.post("/recommend", auth, ai.recommend);
module.exports = router;