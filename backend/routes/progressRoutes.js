const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const progress = require("../controllers/progressController");

router.get("/", auth, progress.analytics);

module.exports = router;