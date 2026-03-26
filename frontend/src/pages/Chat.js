import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/api";
import Sidebar from "../components/Sidebar";
import toast from "react-hot-toast";

export default function ChatPage() {
  const { docId } = useParams();
  const [messages, setMessages] = useState([]);
  const [q, setQ] = useState("");

  useEffect(() => {
    fetchChat();
  }, [docId]);

  const fetchChat = async () => {
    try {
      const res = await API.get(`/ai/chats/${docId}`);
      setMessages(res.data);
    } catch {
      toast.error("Failed to load chat");
    }
  };

  const ask = async () => {
    if (!q.trim()) return;
    try {
      const res = await API.post("/ai/ask", { docId, question: q });
      setMessages((prev) => [
        ...prev,
        { role: "user", text: q },
        { role: "ai", text: res.data.answer },
      ]);
      setQ("");
    } catch {
      toast.error("AI response failed");
    }
  };

  return (
    <div className="flex min-h-screen">
    
      <div className="flex-1 flex flex-col p-6">
        <h1 className="text-xl font-bold mb-4">AI Chat</h1>

        <div className="flex-1 overflow-y-auto space-y-2 mb-4">
          {messages.map((msg, i) => (
            <div key={i} className={msg.role === "user" ? "text-right" : ""}>
              <span
                className={`inline-block px-4 py-2 rounded-lg ${
                  msg.role === "user" ? "bg-blue-600 text-white" : "bg-gray-200"
                }`}
              >
                {msg.text}
              </span>
            </div>
          ))}
        </div>

        <div className="flex gap-2">
          <input
            className="input flex-1"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Ask AI..."
          />
          <button onClick={ask} className="btn-primary">
            Send
          </button>
        </div>
      </div>
    </div>
  );
}