import { useState } from "react";
import API from "../api/api";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Loader from "../components/Loader";

export default function Notes() {
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    setLoading(true);
    const res = await API.post("/ai/notes", { docId: "DOC_ID" });
    setNotes(res.data.notes);
    setLoading(false);
  };

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1">
        <Navbar />

        <div className="p-6">
          <button onClick={generate} className="btn-primary">
            Generate Notes
          </button>

          {loading ? <Loader /> : (
            <div className="card mt-4 whitespace-pre-wrap">{notes}</div>
          )}
        </div>
      </div>
    </div>
  );
}