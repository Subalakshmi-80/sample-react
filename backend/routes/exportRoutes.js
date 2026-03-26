const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const exp = require("../controllers/exportController");

router.post("/notes", auth, exp.exportNotes);
router.post("/flashcards", auth, exp.exportFlashcards);

module.exports = router;