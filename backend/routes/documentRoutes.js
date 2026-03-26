const router = require("express").Router();
const multer = require("multer");
const auth = require("../middleware/authMiddleware");
const {
  upload,
  getDocs,
  deleteDoc,
  download,
  renameDoc
} = require("../controllers/documentController");

const uploadFile = multer({ dest: "uploads/" });

router.post("/upload", auth, uploadFile.single("pdf"), upload);
router.get("/", auth, getDocs);
router.delete("/:id", auth, deleteDoc);
router.get("/download/:id", auth, download);
router.put("/:id/rename", auth, renameDoc);

module.exports = router;