/**
 * js/results.js
 * Calculates final scores, accuracy, answer review items, and feedback tiers.
 */

export function calculateQuizResults({ questions, userAnswers, timeTakenSeconds }) {
  const totalQuestions = questions.length;
  let correctCount = 0;
  let incorrectCount = 0;
  let unansweredCount = 0;

  const reviewItems = questions.map((q, index) => {
    const selectedIndex = userAnswers[index];
    const isAnswered = selectedIndex !== null && selectedIndex !== undefined;
    const isCorrect = isAnswered && selectedIndex === q.correctIndex;

    if (!isAnswered) {
      unansweredCount += 1;
    } else if (isCorrect) {
      correctCount += 1;
    } else {
      incorrectCount += 1;
    }

    return {
      index,
      question: q.question,
      options: q.options,
      selectedIndex: isAnswered ? selectedIndex : null,
      correctIndex: q.correctIndex,
      isAnswered,
      isCorrect,
      explanation: q.explanation
    };
  });

  const percentage =
    totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

  return {
    totalQuestions,
    correctCount,
    incorrectCount,
    unansweredCount,
    score: correctCount,
    maxScore: totalQuestions,
    percentage,
    timeTakenSeconds: Math.max(0, Math.floor(timeTakenSeconds || 0)),
    reviewItems
  };
}

export function getPerformanceFeedback(percentage) {
  if (percentage >= 90) {
    return {
      badge: 'Mastery Unlocked',
      message: 'Outstanding precision! You command this topic with top-tier accuracy.'
    };
  }
  if (percentage >= 70) {
    return {
      badge: 'Strong Performance',
      message: 'Great job! You have a strong grasp of the material—check the review for any misses.'
    };
  }
  if (percentage >= 50) {
    return {
      badge: 'Solid Foundation',
      message: 'Good effort! You passed the halfway mark and are building steady momentum.'
    };
  }
  return {
    badge: 'Keep Practicing',
    message: 'Every attempt strengthens recall. Review the explanations and try again!'
  };
}

export default calculateQuizResults;