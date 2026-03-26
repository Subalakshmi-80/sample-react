const mongoose = require("mongoose");

const flashSchema = new mongoose.Schema({
  user: mongoose.Schema.Types.ObjectId,
  cards: [
    {
      question: String,
      answer: String,
      favorite: { type: Boolean, default: false }
    }
  ]
});

module.exports = mongoose.model("Flashcard", flashSchema);