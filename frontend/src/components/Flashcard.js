import { useState } from "react";

export default function Flashcard({ card, onFav }) {
  const [flip, setFlip] = useState(false);

  return (
    <div
      onClick={() => setFlip(!flip)}
      className="p-6 shadow rounded cursor-pointer bg-white"
    >
      <p>{flip ? card.answer : card.question}</p>
      <button onClick={(e) => { e.stopPropagation(); onFav(card._id); }}>
        ⭐
      </button>
    </div>
  );
}