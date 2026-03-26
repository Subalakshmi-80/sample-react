import { useState } from "react";
import API from "../api/api";
import Sidebar from "../components/Sidebar";

export default function StudyPlan() {
  const [plan, setPlan] = useState("");

  const generate = async () => {
    const res = await API.post("/ai/study-plan", { docId: "DOC_ID" });
    setPlan(res.data.plan);
  };

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 p-6">
        <button onClick={generate} className="btn-primary">
          Generate Study Plan
        </button>

        <div className="card mt-4 whitespace-pre-wrap">{plan}</div>
      </div>
    </div>
  );
}