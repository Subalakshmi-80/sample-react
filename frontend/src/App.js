import { BrowserRouter, Routes, Route  } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Upload from "./pages/Upload";
import Chat from "./pages/Chat";
import Notes from "./pages/Notes";
import Summary from "./pages/Summary";
import Quiz from "./pages/Quiz";
import Flashcards from "./pages/Flashcards";
import Analytics from "./pages/Analytics";
import StudyPlan from "./pages/StudyPlan";
import Recommendations from "./pages/Recommendations";
import Profile from "./pages/Profile";

function App() {
  return (
    <BrowserRouter>
    <Toaster position="top-right" reverseOrder={false} />
      <Routes>

      
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/upload" element={<Upload />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/notes" element={<Notes />} />
        <Route path="/summary" element={<Summary />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/flashcards" element={<Flashcards />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/study-plan" element={<StudyPlan />} />
        <Route path="/recommendations" element={<Recommendations />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;