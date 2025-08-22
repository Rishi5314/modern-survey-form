import React from "react";

export default function ViewQuestions({ questionsList, setQuestionsList }) {
  const [currentIndex, setCurrentIndex] = React.useState(0);

  const deleteQuestion = (index) => {
    setQuestionsList(questionsList.filter((_, i) => i !== index));
    if (currentIndex >= questionsList.length - 1) {
      setCurrentIndex(Math.max(0, currentIndex - 1));
    }
  };

  const handleLaunchSurvey = () => {
    localStorage.setItem("questions", JSON.stringify(questionsList));
    window.open('/answer', '_blank');
  };

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-purple-400 mb-2">All Questions</h1>
          <p className="text-gray-300">Manage your survey questions</p>
        </div>

        {questionsList.length === 0 ? (
          <div className="text-center py-12">
            <div className="bg-gray-900 p-8 rounded-2xl border border-purple-500/30">
              <p className="text-gray-400 text-xl mb-2">No questions created yet</p>
              <p className="text-gray-500">Start by creating your first survey question</p>
            </div>
          </div>
        ) : (
          <>
            {/* Current Question Display */}
            <div className="bg-gray-900 p-8 rounded-2xl border border-purple-500/30 mb-6">
              <div className="text-center mb-6">
                <p className="text-purple-300 mb-2">Question {currentIndex + 1} of {questionsList.length}</p>
                <div className="flex justify-center space-x-2 mb-4">
                  {questionsList.map((_, idx) => (
                    <div
                      key={idx}
                      className={`w-3 h-3 rounded-full transition-all duration-300 ${
                        idx === currentIndex ? 'bg-purple-500' : 'bg-gray-600'
                      }`}
                    />
                  ))}
                </div>
              </div>
              
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h3 className="text-2xl font-semibold text-white mb-4">{questionsList[currentIndex].question}</h3>
                  <span className="inline-block bg-purple-600/20 text-purple-300 px-4 py-2 rounded-full text-sm font-medium mb-6">
                    {questionsList[currentIndex].type === 'single' ? 'Single Choice' : questionsList[currentIndex].type === 'multiple' ? 'Multiple Choice' : 'Text Answer'}
                  </span>
                  
                  {questionsList[currentIndex].type === 'text' ? (
                    <div className="mt-4">
                      <p className="text-gray-400 text-sm mb-3">Answer Format:</p>
                      <textarea
                        placeholder="Text answer will appear here..."
                        className="bg-gray-800 border border-gray-700 p-4 w-full rounded-xl text-white placeholder-gray-400 h-32 resize-none"
                        disabled
                      />
                    </div>
                  ) : (
                    questionsList[currentIndex].options?.length > 0 && (
                      <div className="mt-4">
                        <p className="text-gray-400 text-sm mb-3">Options:</p>
                        <div className="space-y-3">
                          {questionsList[currentIndex].options.map((opt, idx) => (
                            <div key={idx} className="flex items-center space-x-3 p-3 bg-gray-800 rounded-xl">
                              <input
                                type={questionsList[currentIndex].type === 'single' ? 'radio' : 'checkbox'}
                                disabled
                                className="text-purple-500"
                              />
                              <span className="text-gray-200 text-lg">{opt}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )
                  )}
                </div>
                
                <button
                  className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-full font-medium transition-all duration-300 ml-6"
                  onClick={() => deleteQuestion(currentIndex)}
                >
                  Delete
                </button>
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex justify-between items-center mb-6">
              <button
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex(currentIndex - 1)}
                className="bg-gray-700 hover:bg-gray-600 disabled:bg-gray-800 disabled:opacity-50 text-white px-6 py-3 rounded-full font-semibold transition-all duration-300"
              >
                ← Previous
              </button>
              
              <button
                onClick={handleLaunchSurvey}
                className="bg-gradient-to-r from-green-600 to-green-800 hover:from-green-700 hover:to-green-900 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 shadow-lg"
              >
                🚀 Launch Survey
              </button>
              
              <button
                disabled={currentIndex === questionsList.length - 1}
                onClick={() => setCurrentIndex(currentIndex + 1)}
                className="bg-gray-700 hover:bg-gray-600 disabled:bg-gray-800 disabled:opacity-50 text-white px-6 py-3 rounded-full font-semibold transition-all duration-300"
              >
                Next →
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
