import React, { useState, useEffect } from "react";
import Slider from "@mui/material/Slider";

export default function AnswerSurvey() {
  const [questions, setQuestions] = useState([]);
  const [responses, setResponses] = useState({});
  const [submitted, setSubmitted] = useState(() => JSON.parse(localStorage.getItem("surveySubmitted")) || false);
  const theme = localStorage.getItem("selectedTheme") || "dark";

  const themes = {
    dark: { bg: "bg-black", text: "text-white", card: "bg-gray-800", input: "bg-gray-700 text-white border-gray-600" },
    light: { bg: "bg-white", text: "text-black", card: "bg-gray-100", input: "bg-white text-black border-gray-300" },
    ocean: { bg: "bg-blue-900", text: "text-white", card: "bg-blue-800", input: "bg-blue-700 text-white border-blue-600" },
    forest: { bg: "bg-green-900", text: "text-white", card: "bg-green-800", input: "bg-green-700 text-white border-green-600" },
  };

  const currentTheme = themes[theme];

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("questions")) || [];
    setQuestions(saved);
  }, []);

  const handleResponse = (question, value) => {
    const newResponses = { ...responses, [question]: value };
    setResponses(newResponses);
    localStorage.setItem("surveyResponses", JSON.stringify(newResponses));
  };

  const handleSubmitAll = () => {
    // Save latest responses and mark survey as submitted
    localStorage.setItem("surveyResponses", JSON.stringify(responses));
    localStorage.setItem("surveySubmitted", JSON.stringify(true));
    setSubmitted(true);
    // small non-blocking confirmation
    try {
      const now = new Date().toISOString();
      const record = { timestamp: now, responses };
      const history = JSON.parse(localStorage.getItem("surveySubmissions")) || [];
      history.push(record);
      localStorage.setItem("surveySubmissions", JSON.stringify(history));
    } catch (e) {
      // ignore history errors
    }
    // keep UI intact; use a lightweight feedback
    alert("Survey submitted — your responses were saved locally.");
  };

  return (
    <div className={`min-h-screen p-6 ${currentTheme.bg} ${currentTheme.text}`}>
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center mb-12">
          <h1 className={`text-5xl font-bold mb-4 ${currentTheme.text} bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent`}>📋 Survey Form</h1>
          <p className={`text-lg ${currentTheme.text} opacity-70`}>Please answer all questions thoughtfully</p>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto mt-4 rounded-full"></div>
        </div>
        
  {questions.map((q, i) => (
          <div key={i} className={`p-8 rounded-2xl border-2 ${currentTheme.card} shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:-translate-y-1 border-purple-500/20`}>
            <div className="flex items-start space-x-4 mb-6">
              <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                {i + 1}
              </div>
              <h2 className={`text-2xl font-semibold ${currentTheme.text} leading-relaxed`}>{q.question}</h2>
            </div>

            {/* Single Choice */}
            {q.type === "single" &&
              q.options.map((opt, idx) => (
                <label key={idx} className={`flex items-center mb-4 p-4 rounded-xl cursor-pointer transition-all duration-200 hover:bg-purple-500/10 ${
                  responses[q.question] === opt ? 'bg-purple-500/20 border-2 border-purple-500' : 'border-2 border-transparent'
                }`}>
                  <input
                    type="radio"
                    name={`q-${i}`}
                    checked={responses[q.question] === opt}
                    onChange={() => handleResponse(q.question, opt)}
                    className="mr-4 w-5 h-5 text-purple-500 focus:ring-purple-500"
                  />
                  <span className={`text-lg ${currentTheme.text}`}>{opt}</span>
                </label>
              ))}

            {/* Multiple Choice */}
            {q.type === "multiple" &&
              q.options.map((opt, idx) => (
                <label key={idx} className={`flex items-center mb-4 p-4 rounded-xl cursor-pointer transition-all duration-200 hover:bg-purple-500/10 ${
                  (responses[q.question] || []).includes(opt) ? 'bg-purple-500/20 border-2 border-purple-500' : 'border-2 border-transparent'
                }`}>
                  <input
                    type="checkbox"
                    checked={(responses[q.question] || []).includes(opt)}
                    onChange={(e) => {
                      let arr = responses[q.question] || [];
                      if (e.target.checked) arr = [...arr, opt];
                      else arr = arr.filter((o) => o !== opt);
                      handleResponse(q.question, arr);
                    }}
                    className="mr-4 w-5 h-5 text-purple-500 focus:ring-purple-500"
                  />
                  <span className={`text-lg ${currentTheme.text}`}>{opt}</span>
                </label>
              ))}

            {/* Text */}
            {q.type === "text" && (
              <div className="relative">
                <textarea
                  className={`w-full p-4 rounded-xl border-2 h-32 resize-none transition-all duration-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-500/20 ${currentTheme.input}`}
                  placeholder="✍️ Share your thoughts here..."
                  value={responses[q.question] || ""}
                  onChange={(e) => handleResponse(q.question, e.target.value)}
                />
                <div className="absolute bottom-2 right-2 text-xs opacity-50">
                  {(responses[q.question] || '').length} characters
                </div>
              </div>
            )}

            {/* Time */}
            {q.type === "time" && (
              <div className="flex items-center space-x-3">
                <span className="text-2xl">🕐</span>
                <input
                  type="time"
                  className={`p-4 rounded-xl border-2 transition-all duration-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-500/20 ${currentTheme.input}`}
                  value={responses[q.question] || ""}
                  onChange={(e) => handleResponse(q.question, e.target.value)}
                />
              </div>
            )}

            {/* Yes/No */}
            {q.type === "yesno" &&
              ["Yes", "No"].map((opt) => (
                <label key={opt} className={`flex items-center mb-4 p-4 rounded-xl cursor-pointer transition-all duration-200 hover:bg-purple-500/10 ${
                  responses[q.question] === opt ? 'bg-purple-500/20 border-2 border-purple-500' : 'border-2 border-transparent'
                }`}>
                  <input
                    type="radio"
                    name={`q-${i}`}
                    checked={responses[q.question] === opt}
                    onChange={() => handleResponse(q.question, opt)}
                    className="mr-4 w-5 h-5 text-purple-500 focus:ring-purple-500"
                  />
                  <span className={`text-lg ${currentTheme.text} flex items-center`}>
                    {opt === 'Yes' ? '✅' : '❌'} {opt}
                  </span>
                </label>
              ))}

            {/* Rating */}
            {q.type === "rating" && (
              <div className="text-center py-4">
                <div className="flex justify-center space-x-2 mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onClick={() => handleResponse(q.question, star)}
                      className={`text-4xl transition-all duration-300 transform hover:scale-110 ${
                        (responses[q.question] || 0) >= star 
                          ? "text-yellow-400 drop-shadow-lg" 
                          : "text-gray-400 hover:text-yellow-300"
                      }`}
                    >
                      ⭐
                    </button>
                  ))}
                </div>
                <div className={`inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30`}>
                  <span className={`text-lg font-semibold ${currentTheme.text}`}>
                    {responses[q.question] ? `${responses[q.question]}/5 Stars` : 'Click to rate'}
                  </span>
                </div>
              </div>
            )}
          </div>
        ))}

        {/* Submit Button (non-intrusive) */}
        <div className="flex justify-center mt-6">
          <button
            onClick={handleSubmitAll}
            disabled={submitted}
            className={`px-6 py-3 rounded-full text-white transition-all duration-200 ${submitted ? 'bg-gray-600 cursor-default' : 'bg-gradient-to-r from-purple-600 to-pink-500 hover:scale-105'}`}
          >
            {submitted ? 'Submitted' : 'Submit Survey'}
          </button>
        </div>
      </div>
    </div>
  );
}
