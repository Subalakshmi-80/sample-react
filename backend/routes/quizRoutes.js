const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const quiz = require("../controllers/quizController");

router.post("/submit", auth, quiz.submit);

module.exports = router;