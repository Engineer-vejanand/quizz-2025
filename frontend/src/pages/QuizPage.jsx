/* eslint-disable no-irregular-whitespace */
import { useEffect, useState, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom"; 

// Helper function to shuffle options
const shuffleOptions = (question) => {
  // Standard non-deterministic shuffle, runs only once via useMemo
  const allOptions = [...question.incorrect_answers, question.correct_answer];
  return allOptions.sort(() => Math.random() - 0.5);
};

// =================================================================
// 1. RESULTS SCREEN COMPONENT (Displays final score and review)
// =================================================================
const ResultsScreen = ({ results, navigate }) => {
    const { finalScore, totalQuestions, resultsComparison, saveError } = results;
    
    const handleGoToDashboard = () => {
        navigate('/dashboard');
    };

    // Calculate the percentage score
    const scorePercentage = ((finalScore / totalQuestions) * 100).toFixed(0);
    // Use neutral colors and classes that are more likely to be available universally
    const scoreColor = finalScore / totalQuestions > 0.7 ? 'text-green-600' : finalScore / totalQuestions > 0.4 ? 'text-yellow-600' : 'text-red-600';

    return (
        <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6">
            <div className="max-w-4xl mx-auto p-6 sm:p-10 bg-white shadow-2xl rounded-3xl border-t-8 border-indigo-500">
                <h2 className="text-4xl sm:text-5xl font-extrabold text-center text-gray-800 mb-2 tracking-tight">
                    Quiz Complete! 🏁
                </h2>
                <p className="text-center text-base sm:text-lg text-gray-500 mb-8">
                    Review your performance and key learning points.
                </p>

                {/* Score and Save Status - Responsive Layout */}
                <div className="flex flex-col sm:flex-row justify-around items-stretch sm:items-center mb-10 space-y-4 sm:space-y-0 sm:space-x-4">
                    {/* Score Card */}
                    <div className="bg-indigo-50 p-6 rounded-xl text-center flex-1 shadow-md border-l-4 border-indigo-400">
                        <p className="text-xl text-indigo-700 font-semibold mb-2">Your Final Score</p>
                        <p className="text-5xl sm:text-6xl font-extrabold text-indigo-600">
                            {finalScore} / {totalQuestions}
                        </p>
                        <p className={`mt-2 text-lg font-bold ${scoreColor}`}>{scorePercentage}% Accuracy</p>
                    </div>

                    {/* Save Status */}
                    {saveError ? (
                        <div className="bg-red-50 p-6 rounded-xl text-center flex-1 shadow-md border-l-4 border-red-400">
                            <p className="text-xl font-bold text-red-700 mb-1">Save Failed ⚠️</p>
                            <p className="text-sm text-red-600">Please check network connection. Score not recorded.</p>
                        </div>
                    ) : (
                        <div className="bg-green-50 p-6 rounded-xl text-center flex-1 shadow-md border-l-4 border-green-400">
                            <p className="text-xl font-bold text-green-700 mb-1">Score Saved! ✅</p>
                            <p className="text-sm text-green-600">Your results are visible on the dashboard.</p>
                        </div>
                    )}
                </div>
                
                {/* Manual Redirect Button */}
                <div className="text-center mb-12">
                    <button
                        onClick={handleGoToDashboard}
                        className="w-full sm:w-auto px-10 py-4 bg-purple-600 text-white font-bold text-lg sm:text-xl rounded-full shadow-xl hover:bg-purple-700 transition duration-300 transform hover:scale-[1.05]"
                    >
                        Go to Dashboard &rarr;
                    </button>
                </div>

                {/* Detailed Answers Section */}
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-700 mb-6 border-b pb-2">
                    Detailed Review
                </h3>
                
                <div className="space-y-6">
                    {resultsComparison.map((item, index) => (
                        <div 
                            key={index} 
                            className={`p-5 rounded-xl shadow-lg border-l-4 ${item.is_correct ? 'bg-white border-green-500 hover:bg-green-50' : 'bg-white border-red-500 hover:bg-red-50'} transition duration-200`}
                        >
                            <p className="font-semibold text-base sm:text-lg text-gray-800 mb-3">
                                {index + 1}. <span dangerouslySetInnerHTML={{ __html: item.question }} />
                            </p>

                            {/* Status Label */}
                            <p className={`text-sm font-bold p-1 rounded inline-block mb-3 ${
                                item.is_correct ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                            }`}>
                                {item.is_correct ? 'CORRECT' : 'INCORRECT'}
                            </p>

                            <ul className="text-sm sm:text-base space-y-2">
                                <li className="text-green-600 font-medium border-l-2 border-green-300 pl-3">
                                    **Correct:** <span dangerouslySetInnerHTML={{ __html: item.correct_answer }} />
                                </li>
                                {!item.is_correct && (
                                    <li className="text-red-600 border-l-2 border-red-300 pl-3">
                                        **Your Answer:** <span dangerouslySetInnerHTML={{ __html: item.user_answer || '(Not Answered)' }} />
                                    </li>
                                )}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

// =================================================================
// 2. MAIN QUIZPAGE COMPONENT
// =================================================================

const QuizPage = () => {
  const { category } = useParams();
  const navigate = useNavigate();
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});

    // State for results and finished status
    const [quizFinished, setQuizFinished] = useState(false); 
    const [finalResults, setFinalResults] = useState(null); 
    
    // Define API base URL for submission - This is correct for relative paths
    const API_BASE_URL = "/api"; 


  // Use useMemo to store the shuffled options
  const shuffledQuestions = useMemo(() => {
    // Wait until questions are loaded before shuffling
    if (questions.length === 0) return [];
    return questions.map(q => ({
      ...q,
      shuffledOptions: shuffleOptions(q),
    }));
  }, [questions]);


  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        // Simple exponential backoff for retries
        let res;
        const maxRetries = 3;
        for (let i = 0; i < maxRetries; i++) {
            res = await fetch(
                `https://opentdb.com/api.php?amount=10&category=${category}&type=multiple`
            );
            if (res.ok) break;
            // Wait for 2^i seconds before retrying
            if (i < maxRetries - 1) await new Promise(resolve => setTimeout(resolve, Math.pow(2, i) * 1000));
        }
        
        if (!res.ok) {
            throw new Error(`Failed to fetch questions after ${maxRetries} attempts.`);
        }

        const data = await res.json();

        if (data.response_code === 0 && data.results.length > 0) {
          setQuestions(data.results);
        } else {
          // Handle case where API is reachable but returns no questions
          setError(`No questions found for category ID ${category}. Try a different one.`);
        }
      } catch (err) {
        setError(`Failed to fetch questions: ${err.message}. Please check your network connection.`);
      } finally {
        setLoading(false);
      }
    };

    fetchQuestions();
  }, [category]);
    
  // --- Event Handlers ---
  const handleOptionSelect = (option) => {
    setUserAnswers({ ...userAnswers, [currentQuestionIndex]: option, });
  };
  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prevIndex => prevIndex + 1);
    }
  };
  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prevIndex => prevIndex - 1);
    }
  };


/**
 * @function handleSubmit
 */
const handleSubmit = async () => {
    let correctCount = 0;
    let totalQuestions = questions.length;       
    let resultsComparison = [];
    let saveError = false; 

    // 1. Calculate Score
    shuffledQuestions.forEach((q, index) => {
        const selectedAnswer = userAnswers[index];
        const isCorrect = selectedAnswer === q.correct_answer;
        if (isCorrect) correctCount++;
        
        resultsComparison.push({
            question: q.question,
            correct_answer: q.correct_answer,
            user_answer: selectedAnswer,
            is_correct: isCorrect,
        });
    });

    // 2. Get Real Token from LocalStorage
    const userToken = localStorage.getItem("token"); 

    if (!userToken) {
        console.error("No token found. Please log in.");
        saveError = true; 
    } else {
        // Match the model: category, score, totalQuestions
        const submissionData = { 
            category: questions[0].category, // Get actual category name from API
            score: correctCount,
            totalQuestions: totalQuestions
        };
        
        try {
            const response = await fetch(`${API_BASE_URL}/quiz/submit`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${userToken}`, // Real JWT
                },
                body: JSON.stringify(submissionData),
            });

            if (!response.ok) {
                throw new Error("Failed to save to database");
            }
            
            saveError = false; 
            
        } catch (error) {
            console.error("Backend Error:", error);
            saveError = true;
        }
    }
    
    // 3. Show Results
    setFinalResults({ 
        finalScore: correctCount, 
        totalQuestions, 
        resultsComparison, 
        saveError 
    });
    setQuizFinished(true);
};

// --- Conditional Renders (Loading, Error, Results) ---

  if (loading)
    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <p className="text-xl font-medium text-indigo-500">Loading questions...</p>
        </div>
    );

  if (error)
    return (
        <div className="min-h-screen bg-red-50 flex items-center justify-center">
            <p className="text-xl font-medium text-red-700 p-8 rounded-xl border border-red-300 shadow-lg">{error}</p>
        </div>
    );

    // Show results screen and pass navigate
    if (quizFinished && finalResults) {
        return <ResultsScreen results={finalResults} navigate={navigate} />; 
    }

  // Get the current question to display
  const currentQuestion = shuffledQuestions[currentQuestionIndex];
  const totalQuestions = questions.length;
  const isLastQuestion = currentQuestionIndex === totalQuestions - 1;
  const isAnswered = userAnswers[currentQuestionIndex] !== undefined;


  // --- Component Styling / Logic for Option Buttons ---

  const getOptionButtonClasses = (option) => {
    let classes = "block w-full text-left p-4 rounded-xl transition transform duration-300 text-sm sm:text-base ";
    
    // Check if this is the currently selected option
    if (userAnswers[currentQuestionIndex] === option) {
      classes += " bg-indigo-600 text-white font-semibold shadow-xl scale-[1.02] ring-2 ring-indigo-400 "; // Selected color
    } else {
      classes += " bg-white text-gray-800 hover:bg-indigo-50 border border-gray-200 hover:border-indigo-400 shadow-md"; // Default/Hover
    }
    
    return classes;
  };
  
  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="p-4 max-w-3xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-center mb-2 text-gray-800 tracking-tight">
          Quiz Challenge! 🚀
        </h1>
        <p className="text-center text-base sm:text-lg mb-8 text-gray-500 font-light">
            Category: <span className="font-medium text-indigo-600" dangerouslySetInnerHTML={{ __html: currentQuestion.category }} />
        </p>

        {/* Progress Bar */}
        <div className="mb-8">
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div 
                    className="h-full bg-indigo-500 transition-all duration-500 ease-out" 
                    style={{ width: `${((currentQuestionIndex + 1) / totalQuestions) * 100}%` }}
                ></div>
            </div>
            <p className="text-right text-sm font-medium text-indigo-600 mt-1">
                {currentQuestionIndex + 1} / {totalQuestions}
            </p>
        </div>


        {/* Question Card with Slide Effect Setup */}
        <div 
          key={currentQuestionIndex} 
          className="bg-white shadow-2xl p-6 sm:p-10 rounded-3xl mb-10 border-t-8 border-indigo-500 animate-fadeIn" 
          style={{ animationName: 'fadeIn', animationDuration: '0.5s' }}
        > 
          <h2
            className="font-bold text-xl sm:text-2xl mb-8 text-gray-800"
            dangerouslySetInnerHTML={{ __html: `Q${currentQuestionIndex + 1}: ${currentQuestion.question}` }}
          />

          <div className="space-y-3">
            {currentQuestion.shuffledOptions.map((option, i) => (
                <button
                    key={i}
                    onClick={() => handleOptionSelect(option)}
                    className={getOptionButtonClasses(option)}
                    dangerouslySetInnerHTML={{ __html: option }}
                />
            ))}
          </div>
        </div>
        
        {/* --- Navigation Buttons --- */}
        <div className="flex justify-between mt-10">
          <button
            onClick={handlePrevious}
            disabled={currentQuestionIndex === 0}
            className={`w-1/3 sm:w-auto px-6 sm:px-8 py-3 rounded-full font-semibold text-base transition shadow-lg ${
              currentQuestionIndex === 0 
                ? "bg-gray-300 text-gray-500 cursor-not-allowed" 
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            &larr; Prev
          </button>

          {isLastQuestion ? (
            <button
              onClick={handleSubmit}
              className="w-1/2 sm:w-auto px-8 sm:px-10 py-3 rounded-full font-bold text-base bg-green-600 text-white hover:bg-green-700 transition shadow-xl"
            >
              Submit Quiz
            </button>
          ) : (
            <button
              onClick={handleNext}
              disabled={!isAnswered} 
              className={`w-1/3 sm:w-auto px-8 sm:px-10 py-3 rounded-full font-semibold text-base transition shadow-lg ${
                !isAnswered 
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed" 
                  : "bg-indigo-600 text-white hover:bg-indigo-700"
              }`}
            >
              Next &rarr;
            </button>
          )}
        </div>

        <style>{`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateX(10px); }
            to { opacity: 1; transform: translateX(0); }
          }
        `}</style>
      </div>
    </div>
  );
};

export default QuizPage;