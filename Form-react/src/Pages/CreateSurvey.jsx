import React, { useState } from "react";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import Slider from "@mui/material/Slider";

export default function CreateSurvey({ questionsList, setQuestionsList }) {
  const [questionText, setQuestionText] = useState("");
  const [questionType, setQuestionType] = useState("");
  const [options, setOptions] = useState([]);
  const [optionInput, setOptionInput] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [previewMode, setPreviewMode] = useState(false);
  const [theme, setTheme] = useState(localStorage.getItem("selectedTheme") || "dark");

  // Themes
  const themes = {
    dark: { bg: "bg-black", text: "text-white", input: "bg-gray-800 text-white border-gray-600", card: "bg-gray-900" },
    light: { bg: "bg-white", text: "text-black", input: "bg-white text-black border-gray-300", card: "bg-gray-100" },
    ocean: { bg: "bg-blue-900", text: "text-white", input: "bg-blue-800 text-white border-blue-600", card: "bg-blue-700" },
    forest: { bg: "bg-green-900", text: "text-white", input: "bg-green-800 text-white border-green-600", card: "bg-green-700" },
  };
  const currentTheme = themes[theme];

  // Save theme
  const handleThemeChange = (e) => {
    setTheme(e.target.value);
    localStorage.setItem("selectedTheme", e.target.value);
  };

  // Export responses
  const exportResponses = () => {
    const responses = JSON.parse(localStorage.getItem("surveyResponses")) || {};
    if (!Object.keys(responses).length) {
      alert("No responses found to export!");
      return;
    }
    const data = Object.entries(responses).map(([question, answer]) => ({
      Question: question,
      Answer: Array.isArray(answer) ? answer.join(", ") : answer,
    }));
    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "SurveyResponses");
    const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
    saveAs(new Blob([excelBuffer]), "survey_responses.xlsx");
    const csv = XLSX.utils.sheet_to_csv(worksheet);
    saveAs(new Blob([csv], { type: "text/csv;charset=utf-8;" }), "survey_responses.csv");
  };

  // Add option
  const addOption = () => {
    if (optionInput.trim()) {
      setOptions([...options, optionInput]);
      setOptionInput("");
    }
  };

  // Save or update question
  const saveQuestion = () => {
    if (!questionText.trim()) return;
    let finalOptions = options;
    if (questionType === "yesno") finalOptions = ["Yes", "No"];
    if (["text", "time"].includes(questionType)) finalOptions = [];
    if (questionType === "rating" && options.length === 0) {
      finalOptions = [{ type: "stars", min: 1, max: 5 }];
    }

    const newQuestion = { id: Date.now(), type: questionType, question: questionText, options: finalOptions };
    if (editIndex !== null) {
      const updated = [...questionsList];
      updated[editIndex] = newQuestion;
      setQuestionsList(updated);
      setEditIndex(null);
    } else {
      setQuestionsList([...questionsList, newQuestion]);
    }
    setQuestionText("");
    setOptions([]);
    setQuestionType("");
  };

  return (
    <div className={`min-h-screen p-6 ${currentTheme.bg} ${currentTheme.text}`}>
      <div className="max-w-4xl mx-auto space-y-6">
        <h1 className="text-4xl font-bold mb-2 text-center">
          {previewMode ? "Preview Survey" : "Create Survey Question"}
        </h1>

        {/* Theme Selector */}
        {!previewMode && (
          <div className="mb-6">
            <label className={`block font-semibold mb-2 ${currentTheme.text}`}>🎨 Select Theme</label>
            <select value={theme} onChange={handleThemeChange} className={`p-3 rounded-lg border w-full ${currentTheme.input}`}>
              <option value="dark">🌑 Dark</option>
              <option value="light">☀️ Light</option>
              <option value="ocean">🌊 Ocean</option>
              <option value="forest">🌲 Forest</option>
            </select>
          </div>
        )}

        {/* -------- PREVIEW MODE -------- */}
        {previewMode ? (
          <div className={`${currentTheme.card} p-6 rounded-xl space-y-6`}>
            {questionsList.map((q, i) => (
              <div key={i} className="p-4 bg-opacity-40 rounded-lg">
                <p className="text-lg font-semibold mb-2">{i + 1}. {q.question}</p>

                {/* Render based on type */}
                {q.type === "single" &&
                  q.options.map((opt, idx) => (
                    <label key={idx} className="flex items-center mb-2">
                      <input type="radio" disabled className="mr-2" /> {opt}
                    </label>
                  ))}

                {q.type === "multiple" &&
                  q.options.map((opt, idx) => (
                    <label key={idx} className="flex items-center mb-2">
                      <input type="checkbox" disabled className="mr-2" /> {opt}
                    </label>
                  ))}

                {q.type === "yesno" &&
                  ["Yes", "No"].map((opt, idx) => (
                    <label key={idx} className="flex items-center mb-2">
                      <input type="radio" disabled className="mr-2" /> {opt}
                    </label>
                  ))}

                {q.type === "text" && (
                  <input type="text" disabled className={`w-full p-3 rounded-lg border ${currentTheme.input}`} />
                )}

                {q.type === "time" && (
                  <input type="time" disabled className={`w-full p-3 rounded-lg border ${currentTheme.input}`} />
                )}

                {q.type === "rating" && (
                  <>
                    {q.options[0]?.type === "stars" ? (
                      <div className="flex space-x-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <span key={star} className="text-2xl text-yellow-400">⭐</span>
                        ))}
                      </div>
                    ) : (
                      <Slider
                        defaultValue={q.options[0].min}
                        step={1}
                        min={q.options[0].min}
                        max={q.options[0].max}
                        valueLabelDisplay="auto"
                        disabled
                      />
                    )}
                  </>
                )}
              </div>
            ))}

            <div className="flex justify-center">
              <button
                onClick={() => setPreviewMode(false)}
                className="bg-gray-700 hover:bg-gray-600 text-white px-6 py-3 rounded-full"
              >
                🔙 Back to Edit
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Question Type */}
            <div>
              <label className={`block font-semibold mb-2 ${currentTheme.text}`}>Question Type</label>
              <select value={questionType} onChange={(e) => setQuestionType(e.target.value)} className={`p-3 rounded-lg border w-full ${currentTheme.input}`}>
                <option value="">Select Question Type</option>
                <option value="single">Single Choice</option>
                <option value="multiple">Multiple Choice</option>
                <option value="text">Text Answer</option>
                <option value="yesno">Yes / No</option>
                <option value="rating">Rating (Stars/Scale)</option>
                <option value="time">Time Picker</option>
              </select>
            </div>

            {/* Question Text */}
            <div>
              <label className={`block font-semibold mb-2 ${currentTheme.text}`}>Question Text</label>
              <input
                type="text"
                placeholder="Enter your question"
                value={questionText}
                onChange={(e) => setQuestionText(e.target.value)}
                className={`p-3 rounded-lg border w-full ${currentTheme.input}`}
              />
            </div>

            {/* Options (Single/Multiple) */}
            {["single", "multiple"].includes(questionType) && (
              <div>
                <label className={`block font-semibold mb-2 ${currentTheme.text}`}>Answer Options</label>
                <div className="flex space-x-3 mb-4">
                  <input
                    type="text"
                    placeholder="Enter option"
                    value={optionInput}
                    onChange={(e) => setOptionInput(e.target.value)}
                    className={`p-3 rounded-lg border flex-grow ${currentTheme.input}`}
                  />
                  <button onClick={addOption} className="bg-purple-600 text-white px-6 py-3 rounded-lg">
                    Add
                  </button>
                </div>
                <div className="space-y-2">
                  {options.map((opt, i) => (
                    <div key={i} className="flex justify-between p-3 rounded-lg border">
                      <span>{opt}</span>
                      <button
                        className="bg-red-600 text-white px-3 py-1 rounded"
                        onClick={() => setOptions(options.filter((_, idx) => idx !== i))}
                      >
                        Delete
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Rating Options */}
            {questionType === "rating" && (
              <div className="mt-4 space-y-4">
                <label className={`block font-semibold mb-2 ${currentTheme.text}`}>Rating Style</label>
                <select
                  value={options[0]?.type || "stars"}
                  onChange={(e) => setOptions([{ type: e.target.value, min: 1, max: 5 }])}
                  className={`p-3 rounded-lg border w-full ${currentTheme.input}`}
                >
                  <option value="stars">⭐ Stars (1–5)</option>
                  <option value="scale">🔢 Scale (Custom)</option>
                </select>

                {options[0]?.type === "scale" && (
                  <div className="flex space-x-4">
                    <div>
                      <label className="block">Min</label>
                      <input
                        type="number"
                        min="1"
                        value={options[0].min}
                        onChange={(e) => setOptions([{ ...options[0], min: parseInt(e.target.value) }])}
                        className={`p-2 rounded border ${currentTheme.input}`}
                      />
                    </div>
                    <div>
                      <label className="block">Max</label>
                      <input
                        type="number"
                        min={options[0].min + 1}
                        value={options[0].max}
                        onChange={(e) => setOptions([{ ...options[0], max: parseInt(e.target.value) }])}
                        className={`p-2 rounded border ${currentTheme.input}`}
                      />
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Save & Preview */}
            <div className="flex space-x-4 pt-4">
              <button onClick={saveQuestion} className="bg-purple-600 text-white px-6 py-3 rounded-lg">
                Save Question
              </button>
              <button onClick={() => setPreviewMode(true)} className="bg-yellow-600 text-white px-6 py-3 rounded-lg">
                Preview
              </button>
            </div>
          </>
        )}

        {/* Launch Survey */}
        {questionsList.length > 0 && !previewMode && (
          <div className="text-center space-x-4 pt-6">
            <button
              onClick={() => {
                localStorage.setItem("questions", JSON.stringify(questionsList));
                alert("Survey saved successfully!");
              }}
              className="bg-gray-600 text-white px-6 py-3 rounded-lg"
            >
              Save Draft
            </button>
            <button
              onClick={() => {
                localStorage.setItem("questions", JSON.stringify(questionsList));
                window.open("/answer", "_blank");
              }}
              className="bg-green-600 text-white px-6 py-3 rounded-lg"
            >
              🚀 Launch Survey
            </button>
            <button onClick={exportResponses} className="bg-blue-600 text-white px-6 py-3 rounded-lg">
              📤 Export Responses
            </button>
            <button onClick={() => window.open("/analytics", "_blank")} className="bg-pink-600 text-white px-6 py-3 rounded-lg">
              📊 View Analytics
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
