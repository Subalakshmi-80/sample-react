import { useEffect, useState } from "react";
import API from "../api/api";
import MainLayout from "../components/MainLayout";
import Chat from "./Chat";
import Quiz from "./Quiz";
import Flashcards from "./Flashcards";
import Loader from "../components/Loader";
import toast from "react-hot-toast";

export default function DocumentsPage() {
  const [docs, setDocs] = useState([]);
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");

  const [activeDoc, setActiveDoc] = useState(null);
  const [activeTab, setActiveTab] = useState("chat");

  // 🔹 Fetch documents
  const fetchDocs = async () => {
    setLoading(true);
    try {
      const res = await API.get("/documents");
      setDocs(res.data);
    } catch {
      toast.error("Failed to load documents ❌");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchDocs();
  }, []);

  // 🔹 Upload
  const upload = async () => {
    if (!file) return toast.error("Select a file ❗");

    const formData = new FormData();
    formData.append("pdf", file);

    try {
      await API.post("/documents/upload", formData);
      toast.success("Uploaded 📄");
      setFile(null);
      fetchDocs();
    } catch {
      toast.error("Upload failed ❌");
    }
  };

  // 🔹 Delete
  const del = async (id) => {
    if (!window.confirm("Delete this document?")) return;

    try {
      await API.delete(`/documents/${id}`);
      toast.success("Deleted 🗑️");
      fetchDocs();
    } catch {
      toast.error("Delete failed ❌");
    }
  };

  // 🔹 Rename
  const rename = async (doc) => {
    const newName = prompt("Enter new document name", doc.name);

    if (!newName || newName === doc.name) return;

    try {
      await API.put(`/documents/${doc._id}/rename`, {
        name: newName,
      });

      toast.success("Renamed ✏️");
      fetchDocs();
    } catch {
      toast.error("Rename failed ❌");
    }
  };

  // 🔹 Open AI
  const openAI = (doc, tab = "chat") => {
    setActiveDoc(doc);
    setActiveTab(tab);
  };

  // 🔎 Filtered documents
  const filteredDocs = docs.filter((d) =>
    d.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <MainLayout><Loader /></MainLayout>;

  return (
    <MainLayout>
      {!activeDoc ? (
        <>
          <h2 className="text-xl font-bold mb-4">Documents</h2>

          {/* Upload */}
          <div className="card mb-4 p-4 flex gap-2">
            <input
              type="file"
              onChange={(e) => setFile(e.target.files[0])}
            />
            <button onClick={upload} className="btn-primary">
              Upload
            </button>
          </div>

          {/* 🔎 Search */}
          <input
            type="text"
            placeholder="Search documents..."
            className="input mb-4 w-full"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {/* Document List */}
          {filteredDocs.length === 0 ? (
            <p>No documents found</p>
          ) : (
            filteredDocs.map((doc) => (
              <div
                key={doc._id}
                className="card mb-3 p-4 border flex justify-between items-center cursor-pointer hover:bg-gray-50"
              >
                {/* Click document */}
                <div
                  className="flex-1"
                  onClick={() => openAI(doc)}
                >
                  <h3 className="font-bold text-blue-600">
                    {doc.name}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {(doc.size / 1024).toFixed(2)} KB
                  </p>
                </div>

                {/* Buttons */}
                <div className="flex gap-2">

                  {/* 🆕 Rename */}
                  <button
                    className="btn-primary"
                    onClick={(e) => {
                      e.stopPropagation();
                      rename(doc);
                    }}
                  >
                    Rename
                  </button>

                  {/* Chat */}
                  <button
                    className="btn-primary"
                    onClick={(e) => {
                      e.stopPropagation();
                      openAI(doc, "chat");
                    }}
                  >
                    Chat
                  </button>

                  {/* Delete */}
                  <button
                    className="btn-danger px-5 py-2 rounded-lg bg-red-300"
                    onClick={(e) => {
                      e.stopPropagation();
                      del(doc._id);
                    }}
                  >
                    Delete
                  </button>

                </div>
              </div>
            ))
          )}
        </>
      ) : (
        <>
          <button
            className="mb-4 text-blue-600"
            onClick={() => setActiveDoc(null)}
          >
            ← Back to documents
          </button>

          <h2 className="text-xl font-bold mb-4">
            {activeDoc.name}
          </h2>

          <div className="flex gap-4 mb-4">
            <button
              className={`btn ${
                activeTab === "chat"
                  ? "btn-primary"
                  : "btn-secondary"
              }`}
              onClick={() => setActiveTab("chat")}
            >
              Chat
            </button>

            <button
              className={`btn ${
                activeTab === "quiz"
                  ? "btn-primary"
                  : "btn-secondary"
              }`}
              onClick={() => setActiveTab("quiz")}
            >
              Quiz
            </button>

            <button
              className={`btn ${
                activeTab === "flashcard"
                  ? "btn-primary"
                  : "btn-secondary"
              }`}
              onClick={() => setActiveTab("flashcard")}
            >
              Flashcards
            </button>
          </div>

          {activeTab === "chat" && (
            <Chat docId={activeDoc._id} />
          )}
          {activeTab === "quiz" && (
            <Quiz docId={activeDoc._id} />
          )}
          {activeTab === "flashcard" && (
            <Flashcards docId={activeDoc._id} />
          )}
        </>
      )}
    </MainLayout>
  );
}