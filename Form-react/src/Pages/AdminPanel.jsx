import React, { useState } from "react";
import CreateSurvey from "./CreateSurvey";
import ViewQuestions from "./ViewQuestions";

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState("create");
  const [questionsList, setQuestionsList] = useState([]);

  return (
    <div className="flex h-screen bg-black">
      {/* Sidebar */}
      <div className="w-1/5 bg-gray-900 border-r border-purple-500/30 text-white p-6">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-purple-400 mb-2">Admin Panel</h2>
          <p className="text-gray-400 text-sm">Survey Management</p>
        </div>
        
        <nav className="space-y-3">
          <button
            className={`w-full p-4 rounded-xl font-semibold transition-all duration-300 ${
              activeTab === "create" 
                ? "bg-gradient-to-r from-purple-600 to-purple-800 text-white shadow-lg" 
                : "bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white"
            }`}
            onClick={() => setActiveTab("create")}
          >
            📝 Create Survey
          </button>
          <button
            className={`w-full p-4 rounded-xl font-semibold transition-all duration-300 ${
              activeTab === "view" 
                ? "bg-gradient-to-r from-purple-600 to-purple-800 text-white shadow-lg" 
                : "bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white"
            }`}
            onClick={() => setActiveTab("view")}
          >
            👁️ View Questions
          </button>
        </nav>
      </div>

      {/* Main content */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === "create" ? (
          <CreateSurvey questionsList={questionsList} setQuestionsList={setQuestionsList} />
        ) : (
          <ViewQuestions questionsList={questionsList} setQuestionsList={setQuestionsList} />
        )}
      </div>
    </div>
  );
}
