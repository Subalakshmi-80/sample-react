import { useState } from "react";
import API from "../api/api";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

export default function Summary() {
  const [data, setData] = useState("");

  const generate = async () => {
    const res = await API.post("/ai/summary", { docId: "DOC_ID" });
    setData(res.data.summary);
  };

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1">
        <Navbar />

        <div className="p-6">
          <button onClick={generate} className="btn-primary">
            Generate Summary
          </button>

          <div className="card mt-4">{data}</div>
        </div>
      </div>
    </div>
  );
}