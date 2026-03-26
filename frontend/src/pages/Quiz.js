import { useState } from "react";
import API from "../api/api";
import Sidebar from "../components/Sidebar";

export default function Quiz() {
  const [quiz, setQuiz] = useState([]);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);

  const loadQuiz = async () => {
    const res = await API.post("/ai/quiz", { docId: "DOC_ID" });
    setQuiz(res.data.quiz);
  };

  const submit = async () => {
    const res = await API.post("/quiz/submit", { answers });
    setResult(res.data);
  };

  return (
    <div className="flex">
      

      <div className="flex-1 p-6">
        <button onClick={loadQuiz} className="btn-primary mb-4">
          Generate Quiz
        </button>

        {quiz.map((q, i) => (
          <div key={i} className="card mb-4">
            <p className="font-semibold">{q.question}</p>

            {q.options.map((opt, j) => (
              <label key={j} className="block mt-2">
                <input
                  type="radio"
                  name={i}
                  onChange={() => setAnswers({ ...answers, [i]: opt })}
                /> {opt}
              </label>
            ))}
          </div>
        ))}

        {quiz.length > 0 && (
          <button onClick={submit} className="btn-primary">
            Submit
          </button>
        )}

        {result && <p className="mt-4 text-green-600">Score: {result.score}</p>}
      </div>
    </div>
  );
}