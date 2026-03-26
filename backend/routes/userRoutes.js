const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const {
  getProfile,
  updateProfile,
  changePassword,
  updateLanguage,
  dashboard
} = require("../controllers/userController");

router.get("/profile", auth, getProfile);
router.put("/profile", auth, updateProfile);
router.put("/password", auth, changePassword);
router.put("/language", auth, updateLanguage);
router.get("/dashboard", auth, dashboard);
 
module.exports = router;