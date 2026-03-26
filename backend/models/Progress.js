const mongoose = require("mongoose");

const progressSchema = new mongoose.Schema({
  user: mongoose.Schema.Types.ObjectId,
  score: Number
}, { timestamps: true });

module.exports = mongoose.model("Progress", progressSchema);