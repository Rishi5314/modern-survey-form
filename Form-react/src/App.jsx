import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import CreateSurvey from "./Pages/CreateSurvey";
import AnswerSurvey from "./Pages/AnswerSurvey";
import AdminPanel from "./Pages/AdminPanel";
import SurveyAnalytics from "./Pages/SurveyAnalytics";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-black">
        <Routes>
          <Route path="/" element={<AdminPanel/>}/>
          <Route path="/answer" element={<AnswerSurvey />} />
          <Route path="/analytics" element={<SurveyAnalytics />} />
        </Routes>
      </div>
    </Router>
  );
}