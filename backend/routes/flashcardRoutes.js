const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const flash = require("../controllers/flashcardController");

router.post("/save", auth, flash.save);
router.put("/favorite/:id", auth, flash.toggleFavorite);

module.exports = router;