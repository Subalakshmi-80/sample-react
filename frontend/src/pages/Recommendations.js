import { useState } from "react";
import API from "../api/api";
import Sidebar from "../components/Sidebar";

export default function Recommendations() {
  const [data, setData] = useState("");

  const load = async () => {
    const res = await API.post("/ai/recommend");
    setData(res.data.suggestions);
  };

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 p-6">
        <button onClick={load} className="btn-primary">
          Get Recommendations
        </button>

        <div className="card mt-4">{data}</div>
      </div>
    </div>
  );
}