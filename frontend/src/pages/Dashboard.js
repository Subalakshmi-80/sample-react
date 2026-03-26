import { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Loader from "../components/Loader";
import Chat from "./Chat";
import Quiz from "./Quiz";
import Flashcards from "./Flashcards";
// Correct import
import AppContext from "../context/AppContext";
import toast from "react-hot-toast";
import MainLayout from "../components/MainLayout";

export default function Dashboard() {
  const { user } = useContext(AppContext);
  const [stats, setStats] = useState({});
  const [recentDocs, setRecentDocs] = useState([]);
  const [loading, setLoading] = useState(true);

  const [activeDoc, setActiveDoc] = useState(null);   // Selected document for AI activities
  const [activeTab, setActiveTab] = useState("chat"); // chat | quiz | flashcard

  const nav = useNavigate();

  // Fetch dashboard stats
  const fetchDashboard = async () => {
    try {
      const res = await API.get("/user/dashboard");
      setStats(res.data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch dashboard data");
    }
  };

  // Fetch recent documents
  const fetchRecentDocs = async () => {
    try {
      const res = await API.get("/documents");
      setRecentDocs(res.data.reverse().slice(0, 5));
    } catch (err) {
      console.error(err);
      toast.error("Failed to load recent documents");
    }
  };

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      await fetchDashboard();
      await fetchRecentDocs();
      setLoading(false);
    };
    loadData();
  }, []);

  // Open document for AI activities
  const openDoc = (doc) => {
    setActiveDoc(doc);
    setActiveTab("chat"); // default to Chat tab
  };

  if (loading) return <Loader />;

  return (
    <MainLayout>
    <div className="min-h-screen flex flex-col">
     

      {/* Main Content */}
      <div className="flex flex-1">
       

        {/* Dashboard Area */}
        <div className="flex-1 p-6 bg-gray-50 space-y-6">
          {!activeDoc ? (
            <>

              {/* Stats */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-white p-4 shadow rounded">
                  <p className="text-gray-500">Total Documents</p>
                  <p className="text-2xl font-bold">{stats.documentsCount || 0}</p>
                </div>
                <div className="bg-white p-4 shadow rounded">
                  <p className="text-gray-500">Quizzes Taken</p>
                  <p className="text-2xl font-bold">{stats.quizzesTaken || 0}</p>
                </div>
                <div className="bg-white p-4 shadow rounded">
                  <p className="text-gray-500">Quiz Accuracy</p>
                  <p className="text-2xl font-bold">{stats.quizAccuracy || 0}%</p>
                </div>
                <div className="bg-white p-4 shadow rounded">
                  <p className="text-gray-500">Flashcards</p>
                  <p className="text-2xl font-bold">{stats.flashcards || 0}</p>
                </div>
              </div>

              {/* Recent Documents */}
              <div className="bg-white p-4 shadow rounded">
                <h2 className="font-bold mb-2 text-lg">Recent Documents</h2>
                {recentDocs.length === 0 ? (
                  <p className="text-gray-500">No documents uploaded</p>
                ) : (
                  <ul className="space-y-2">
                    {recentDocs.map((doc) => (
                      <li
                        key={doc._id}
                        className="flex justify-between items-center p-3 border rounded hover:bg-gray-100 cursor-pointer"
                        onClick={() => openDoc(doc)}
                      >
                        <span className="font-medium text-blue-600">{doc.name}</span>
                        <span className="text-gray-500 text-sm">
                          {(doc.size / 1024).toFixed(2)} KB
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </>
          ) : (
            <>
              {/* AI Activities Section */}
              <button
                className="mb-4 text-blue-600"
                onClick={() => setActiveDoc(null)}
              >
                ← Back to Dashboard
              </button>

              <h2 className="text-xl font-bold mb-4">{activeDoc.name}</h2>

              {/* Tabs */}
              <div className="flex gap-4 mb-4">
                <button
                  className={`btn ${activeTab === "chat" ? "btn-primary" : "btn-secondary"}`}
                  onClick={() => setActiveTab("chat")}
                >
                  Chat
                </button>
                <button
                  className={`btn ${activeTab === "quiz" ? "btn-primary" : "btn-secondary"}`}
                  onClick={() => setActiveTab("quiz")}
                >
                  Quiz
                </button>
                <button
                  className={`btn ${activeTab === "flashcard" ? "btn-primary" : "btn-secondary"}`}
                  onClick={() => setActiveTab("flashcard")}
                >
                  Flashcards
                </button>
              </div>

              {/* Tab Content */}
              {activeTab === "chat" && <Chat docId={activeDoc._id} />}
              {activeTab === "quiz" && <Quiz docId={activeDoc._id} />}
              {activeTab === "flashcard" && <Flashcards docId={activeDoc._id} />}
            </>
          )}
        </div>
      </div>
    </div>
    </MainLayout>
  );
}