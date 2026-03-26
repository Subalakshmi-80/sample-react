import { useState } from "react";
import API from "../api/api";
import Flashcard from "../components/Flashcard";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

export default function Flashcards() {
  const [cards, setCards] = useState([]);
  const [index, setIndex] = useState(0);

  const load = async () => {
    const res = await API.post("/ai/flashcards", { docId: "DOC_ID" });
    setCards(res.data.cards);
  };

  const toggleFav = async (id) => {
    await API.put(`/flashcards/favorite/${id}`);
    alert("Updated");
  };

  return (
    <div className="flex">
      
      <div className="flex-1">
       
        <div className="p-6">

          <button onClick={load} className="bg-blue-500 text-white px-4 py-2">
            Load Flashcards
          </button>

          {cards.length > 0 && (
            <Flashcard card={cards[index]} onFav={toggleFav} />
          )}

          <div className="mt-4 space-x-2">
            <button onClick={() => setIndex(index - 1)}>Prev</button>
            <button onClick={() => setIndex(index + 1)}>Next</button>
          </div>

        </div>
      </div>
    </div>
  );
}