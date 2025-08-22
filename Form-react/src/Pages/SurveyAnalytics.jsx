import React, { useEffect, useState } from "react";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function SurveyAnalytics() {
  const [aggregatedData, setAggregatedData] = useState({});
  const [totalSubmissions, setTotalSubmissions] = useState(0);
  const theme = localStorage.getItem("selectedTheme") || "dark";

  const themes = {
    dark: { bg: "bg-black", text: "text-white", card: "bg-gray-800", cardText: "text-white" },
    light: { bg: "bg-white", text: "text-black", card: "bg-gray-100", cardText: "text-black" },
    ocean: { bg: "bg-blue-900", text: "text-white", card: "bg-blue-800", cardText: "text-white" },
    forest: { bg: "bg-green-900", text: "text-white", card: "bg-green-800", cardText: "text-white" },
  };

  const currentTheme = themes[theme];
  const COLORS = ["#8884d8", "#82ca9d", "#ffc658", "#ff7f50", "#00c49f"];

  useEffect(() => {
    const responses = JSON.parse(localStorage.getItem("surveyResponses")) || {};
    console.log('Survey Responses:', responses);
    
    if (Object.keys(responses).length === 0) {
      setAggregatedData({});
      setTotalSubmissions(0);
      return;
    }

    // Convert single response object to aggregated format
    const aggregated = {};
    Object.entries(responses).forEach(([question, answer]) => {
      aggregated[question] = [answer]; // Wrap single answer in array
    });
    
    setAggregatedData(aggregated);
    setTotalSubmissions(1);
  }, []);

  // Helper: count duplicates for PieChart
  const countAnswers = (arr) => {
    const counts = {};
    arr.forEach((a) => {
      if (Array.isArray(a)) {
        // Handle multiple choice answers
        a.forEach(choice => {
          counts[choice] = (counts[choice] || 0) + 1;
        });
      } else {
        counts[a] = (counts[a] || 0) + 1;
      }
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  };

  // Helper: get average rating
  const getAverageRating = (arr) => {
    const numbers = arr.filter(a => typeof a === 'number');
    return numbers.length > 0 ? (numbers.reduce((sum, n) => sum + n, 0) / numbers.length).toFixed(1) : 0;
  };

  return (
    <div className={`min-h-screen p-6 ${currentTheme.bg} ${currentTheme.text}`}>
      <div className="max-w-5xl mx-auto space-y-8">
        <div className="text-center mb-8">
          <h1 className={`text-4xl font-bold mb-4 ${currentTheme.text}`}>📊 Survey Analytics</h1>
          <p className={`text-lg ${currentTheme.text} opacity-70`}>
            Total Submissions: <span className="font-semibold">{totalSubmissions}</span>
          </p>
        </div>

        {totalSubmissions === 0 ? (
          <div className="text-center py-16">
            <div className={`${currentTheme.card} p-12 rounded-2xl border-2 border-dashed border-purple-500/30`}>
              <div className="text-6xl mb-6">📈</div>
              <h2 className={`text-2xl font-bold mb-4 ${currentTheme.cardText}`}>No Survey Responses Yet</h2>
              <p className={`text-lg ${currentTheme.cardText} opacity-70 mb-6`}>Take the survey first to see analytics here.</p>
              <button
                onClick={() => window.open('/answer', '_blank')}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300"
              >
                🚀 Take Survey Now
              </button>
            </div>
          </div>
        ) : (
          Object.entries(aggregatedData).map(([question, answers], idx) => {
            const hasRatings = answers.some(a => typeof a === 'number');
            const hasMultipleChoice = answers.some(a => Array.isArray(a));
            
            return (
              <div key={idx} className={`${currentTheme.card} p-6 rounded-lg`}>
                <h2 className={`text-xl font-semibold mb-4 ${currentTheme.cardText}`}>{question}</h2>
                <p className={`text-sm ${currentTheme.cardText} opacity-70 mb-4`}>
                  {answers.length} response{answers.length !== 1 ? 's' : ''}
                </p>

                {hasRatings ? (
                  /* Rating Analytics */
                  <div>
                    <div className="mb-4">
                      <p className={`text-lg ${currentTheme.cardText}`}>
                        Average Rating: <span className="font-bold">{getAverageRating(answers)}/5</span>
                      </p>
                    </div>
                    <ResponsiveContainer width="100%" height={250}>
                      <BarChart data={countAnswers(answers)}>
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="value" fill="#82ca9d" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                ) : hasMultipleChoice || answers.every(a => typeof a === 'string' && ['Yes', 'No'].includes(a)) ? (
                  /* Multiple Choice or Yes/No (Pie Chart) */
                  <ResponsiveContainer width="100%" height={250}>
                    <PieChart>
                      <Pie data={countAnswers(answers)} dataKey="value" cx="50%" cy="50%" outerRadius={80}>
                        {countAnswers(answers).map((_, i) => (
                          <Cell key={i} fill={COLORS[i % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                ) : (
                  /* Text responses */
                  <div className="space-y-2 max-h-60 overflow-y-auto">
                    {answers.map((answer, i) => (
                      <div key={i} className={`p-3 rounded border-l-4 border-purple-500 ${currentTheme.card} bg-opacity-50`}>
                        <p className={`${currentTheme.cardText} text-sm`}>📝 {answer}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

