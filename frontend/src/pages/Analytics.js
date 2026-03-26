import Sidebar from "../components/Sidebar";

export default function Analytics() {
  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 p-6">
        <h2 className="text-2xl font-bold mb-4">Analytics</h2>

        <div className="grid grid-cols-3 gap-4">
          <div className="card">Accuracy: 85%</div>
          <div className="card">Quizzes: 10</div>
          <div className="card">Weak Topics: AI, DBMS</div>
        </div>
      </div>
    </div>
  );
}