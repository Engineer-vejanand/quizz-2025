/**
 * Updates the user's quiz history and highest score in localStorage.
 * * @param {string} category The category of the quiz.
 * @param {number} newScore The score achieved in the latest quiz.
 */
export const updateQuizResults = (category, newScore) => {
  // 1. Get current user data
  const userDataString = localStorage.getItem("user");
  if (!userDataString) {
    console.error("User not logged in. Cannot update score.");
    return;
  }

  const user = JSON.parse(userDataString);

  // 2. Prepare the new history entry
  const newHistoryEntry = {
    category: category,
    score: newScore,
    date: new Date().toISOString(), // Include a timestamp for better history
  };

  // 3. Update History
  const updatedHistory = user.quizHistory
    ? [...user.quizHistory, newHistoryEntry]
    : [newHistoryEntry];

  // 4. Update Highest Score
  const currentHighest = user.highestScore ?? 0;
  const newHighestScore = Math.max(currentHighest, newScore);

  // 5. Create the updated user object
  const updatedUser = {
    ...user,
    highestScore: newHighestScore,
    quizHistory: updatedHistory,
  };

  // 6. Save back to localStorage
  localStorage.setItem("user", JSON.stringify(updatedUser));

  // Note: To make the Dashboard automatically refresh, you might also need
  // to trigger a state change in the main app (e.g., by updating a global 
  // user state via Context or Redux), but updating localStorage is the core step.
};