const Flashcard = require("../models/Flashcard");

exports.save = async (req, res) => {
  const cards = await Flashcard.create({
    user: req.user._id,
    cards: req.body.cards
  });

  res.json(cards);
};
exports.toggleFavorite = async (req, res) => {
  const card = await Flashcard.findById(req.params.id);

  card.cards[req.body.index].favorite =
    !card.cards[req.body.index].favorite;

  await card.save();
  res.json(card);
};