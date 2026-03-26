const Document = require("../models/Document");
const { parsePDF } = require("../utils/pdfParser");
const fs = require("fs");

exports.upload = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ msg: "No file uploaded" });

    if (req.file.mimetype !== "application/pdf") {
      return res.status(400).json({ msg: "Only PDF allowed" });
    }

    const text = await parsePDF(req.file.path);

    const doc = await Document.create({
      user: req.user.id,
      name: req.file.originalname,
     fileUrl: `/uploads/${req.file.filename}`,
      text,
      size: req.file.size
    });

    res.json({ message: "Uploaded successfully", doc });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Server error" });
  }
};

exports.getDocs = async (req, res) => {
  try {
    const docs = await Document.find({ user: req.user.id });
    res.json(docs);
  } catch (error) {
    res.status(500).json({ msg: "Server error" });
  }
};

exports.deleteDoc = async (req, res) => {
  try {
    const doc = await Document.findById(req.params.id);
    if (!doc) return res.status(404).json({ msg: "Document not found" });

    // remove file from disk
    if (fs.existsSync(doc.fileUrl)) fs.unlinkSync(doc.fileUrl);

    await Document.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });
  } catch (error) {
    res.status(500).json({ msg: "Server error" });
  }
};

exports.download = async (req, res) => {
  try {
    const doc = await Document.findById(req.params.id);
    if (!doc) return res.status(404).json({ msg: "Document not found" });

    res.download(doc.fileUrl, doc.name);
  } catch (error) {
    res.status(500).json({ msg: "Server error" });
  }
};

exports.renameDoc = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ msg: "Name required" });
    }

    const doc = await Document.findByIdAndUpdate(
      req.params.id,
      { name },
      { new: true }
    );

    if (!doc) {
      return res.status(404).json({ msg: "Document not found" });
    }

    res.json({ message: "Renamed successfully", doc });
  } catch (error) {
    res.status(500).json({ msg: "Server error" });
  }
};