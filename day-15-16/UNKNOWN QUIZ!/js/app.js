/**
 * js/app.js
 * Main UI controller wiring navigation, theme toggle, async question loading,
 * quiz interactions, timer updates, result grading, review, and localStorage.
 */

import QUESTION_BANK, {
  CATEGORIES,
  DIFFICULTY_TIME_LIMITS,
  getTotalQuestionCount,
  loadQuizQuestions
} from './questions.js';
import { formatSecondsToMMSS } from './timer.js';
import calculateQuizResults, { getPerformanceFeedback } from './results.js';
import storage from './storage.js';
import QuizEngine, { OPTION_LETTERS } from './quiz.js';

const views = {
  home: document.getElementById('homeView'),
  quiz: document.getElementById('quizView'),
  result: document.getElementById('resultView')
};

const els = {
  brandLogoBtn: document.getElementById('brandLogoBtn'),
  navLinks: document.querySelectorAll('.nav-link'),
  themeToggleBtn: document.getElementById('themeToggleBtn'),
  themeIcon: document.getElementById('themeIcon'),
  navStartBtn: document.getElementById('navStartBtn'),
  heroStartBtn: document.getElementById('heroStartBtn'),
  categorySelect: document.getElementById('categorySelect'),
  difficultySelect: document.getElementById('difficultySelect'),
  categoryGrid: document.getElementById('categoryGrid'),
  totalBankCount: document.getElementById('totalBankCount'),
  homeBestScore: document.getElementById('homeBestScore'),
  homeBestMeta: document.getElementById('homeBestMeta'),
  leaderboardBody: document.getElementById('leaderboardBody'),
  clearLeaderboardBtn: document.getElementById('clearLeaderboardBtn'),

  resumeBanner: document.getElementById('resumeBanner'),
  resumeBannerText: document.getElementById('resumeBannerText'),
  resumeQuizBtn: document.getElementById('resumeQuizBtn'),
  discardSavedBtn: document.getElementById('discardSavedBtn'),

  quizLoadingState: document.getElementById('quizLoadingState'),
  loadingStatusText: document.getElementById('loadingStatusText'),
  quizErrorState: document.getElementById('quizErrorState'),
  quizErrorMessage: document.getElementById('quizErrorMessage'),
  retryLoadBtn: document.getElementById('retryLoadBtn'),
  backHomeFromErrorBtn: document.getElementById('backHomeFromErrorBtn'),

  quizPlayer: document.getElementById('quizPlayer'),
  activeCategoryBadge: document.getElementById('activeCategoryBadge'),
  activeDifficultyBadge: document.getElementById('activeDifficultyBadge'),
  loadSuccessBadge: document.getElementById('loadSuccessBadge'),
  questionCounterText: document.getElementById('questionCounterText'),
  progressPercentText: document.getElementById('progressPercentText'),
  progressBarTrack: document.getElementById('progressBarTrack'),
  progressBarFill: document.getElementById('progressBarFill'),
  timerBox: document.getElementById('timerBox'),
  timerDisplay: document.getElementById('timerDisplay'),
  questionNavStrip: document.getElementById('questionNavStrip'),
  questionPrompt: document.getElementById('questionPrompt'),
  optionsContainer: document.getElementById('optionsContainer'),
  answerFeedback: document.getElementById('answerFeedback'),
  prevQuestionBtn: document.getElementById('prevQuestionBtn'),
  nextQuestionBtn: document.getElementById('nextQuestionBtn'),
  quitQuizBtn: document.getElementById('quitQuizBtn'),
  submitQuizBtn: document.getElementById('submitQuizBtn'),

  resultBadge: document.getElementById('resultBadge'),
  resultHeading: document.getElementById('resultHeading'),
  resultMessage: document.getElementById('resultMessage'),
  resultPercentage: document.getElementById('resultPercentage'),
  resultScorePoints: document.getElementById('resultScorePoints'),
  resultTimeTaken: document.getElementById('resultTimeTaken'),
  resTotal: document.getElementById('resTotal'),
  resCorrect: document.getElementById('resCorrect'),
  resIncorrect: document.getElementById('resIncorrect'),
  resUnanswered: document.getElementById('resUnanswered'),
  restartQuizBtn: document.getElementById('restartQuizBtn'),
  reviewAnswersBtn: document.getElementById('reviewAnswersBtn'),
  resultHomeBtn: document.getElementById('resultHomeBtn'),
  reviewPanel: document.getElementById('reviewPanel'),
  reviewList: document.getElementById('reviewList'),

  confirmModal: document.getElementById('confirmModal'),
  confirmModalBody: document.getElementById('confirmModalBody'),
  cancelSubmitBtn: document.getElementById('cancelSubmitBtn'),
  confirmSubmitBtn: document.getElementById('confirmSubmitBtn'),
  toastContainer: document.getElementById('toastContainer')
};

let lastCompletedResults = null;
let lastLaunchConfig = { category: 'JavaScript', difficulty: 'Medium' };

function renderTimerDisplay(remainingSeconds) {
  els.timerDisplay.textContent = formatSecondsToMMSS(remainingSeconds);
  els.timerBox.classList.toggle('danger', remainingSeconds <= 15);
}

const quizEngine = new QuizEngine({
  onStateChange: (snapshot) => {
    renderQuizSnapshot(snapshot);
    if (!snapshot.isFinished && snapshot.questions.length > 0) {
      storage.saveActiveSession(snapshot);
    }
  },
  onTick: (remainingSeconds, snapshot) => {
    renderTimerDisplay(remainingSeconds);
    if (!snapshot.isFinished && snapshot.questions.length > 0) {
      storage.saveActiveSession({
        ...snapshot,
        remainingSeconds
      });
    }
  },
  onAutoSubmit: () => {
    showToast('Time is up! Automatically submitting your quiz.');
    finalizeAndShowResults();
  }
});

function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  els.toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3200);
}

function switchView(viewName) {
  Object.entries(views).forEach(([key, el]) => {
    el.classList.toggle('hidden', key !== viewName);
    el.classList.toggle('active', key === viewName);
  });

  if (viewName !== 'quiz') {
    quizEngine.stopTimer();
  }

  if (viewName === 'home') {
    refreshHomeSummary();
    checkSavedSessionBanner();
  }
}

function setActiveNav(target) {
  els.navLinks.forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.nav === target);
  });
}

function applyTheme(theme) {
  const normalized = theme === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', normalized);
  els.themeIcon.textContent = normalized === 'dark' ? '☀️' : '🌙';
  storage.saveTheme(normalized);
}

function renderCategories() {
  els.categoryGrid.innerHTML = '';

  CATEGORIES.forEach((cat) => {
    const diffCount = Object.keys(QUESTION_BANK[cat.name] || {}).length;
    const qCount = Object.values(QUESTION_BANK[cat.name] || {}).reduce(
      (acc, arr) => acc + arr.length,
      0
    );

    const card = document.createElement('article');
    card.className = 'category-card glass-card';
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `Select ${cat.name} category`);

    card.innerHTML = `
      <div>
        <div class="category-icon" aria-hidden="true">${cat.icon}</div>
        <h3>${cat.name}</h3>
        <p>${cat.description}</p>
      </div>
      <div class="category-footer">
        <span>${qCount} Questions • ${diffCount} Levels</span>
        <span>Select →</span>
      </div>
    `;

    const handleSelect = () => {
      els.categorySelect.value = cat.name;
      els.categorySelect.scrollIntoView({ behavior: 'smooth', block: 'center' });
      showToast(`Selected "${cat.name}" category.`);
    };

    card.addEventListener('click', handleSelect);
    card.addEventListener('dblclick', () => {
      els.categorySelect.value = cat.name;
      launchQuiz(cat.name, els.difficultySelect.value);
    });
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleSelect();
      }
    });

    els.categoryGrid.appendChild(card);
  });
}

function refreshHomeSummary() {
  els.totalBankCount.textContent = String(getTotalQuestionCount());

  const best = storage.getBestScore();
  if (best) {
    els.homeBestScore.textContent = `${best.percentage}%`;
    els.homeBestMeta.textContent = `${best.category} (${best.difficulty}) • ${best.score}/${best.maxScore}`;
  } else {
    els.homeBestScore.textContent = '0%';
    els.homeBestMeta.textContent = 'Complete a quiz to set a record';
  }

  const board = storage.getLeaderboard();
  if (!board.length) {
    els.leaderboardBody.innerHTML = `
      <tr>
        <td colspan="6" class="empty-cell">No quiz scores recorded yet. Start a quiz to claim #1!</td>
      </tr>
    `;
    return;
  }

  els.leaderboardBody.innerHTML = board
    .map(
      (row, idx) => `
      <tr>
        <td class="mono"><strong>#${idx + 1}</strong></td>
        <td>${row.category}</td>
        <td>${row.difficulty}</td>
        <td class="mono">${row.score}/${row.maxScore}</td>
        <td class="mono"><strong>${row.percentage}%</strong></td>
        <td class="mono">${formatSecondsToMMSS(row.timeTakenSeconds)}</td>
      </tr>
    `
    )
    .join('');
}

function checkSavedSessionBanner() {
  const saved = storage.getActiveSession();
  if (saved && Array.isArray(saved.questions) && saved.questions.length > 0 && !saved.isFinished) {
    const answered = Array.isArray(saved.userAnswers)
      ? saved.userAnswers.filter((a) => a !== null).length
      : 0;
    els.resumeBannerText.textContent = `Saved ${saved.category} (${saved.difficulty}) quiz: ${answered}/${saved.questions.length} answered, ${formatSecondsToMMSS(saved.remainingSeconds)} left.`;
    els.resumeBanner.classList.remove('hidden');
  } else {
    els.resumeBanner.classList.add('hidden');
  }
}

function setQuizSubstate(state) {
  els.quizLoadingState.classList.toggle('hidden', state !== 'loading');
  els.quizErrorState.classList.toggle('hidden', state !== 'error');
  els.quizPlayer.classList.toggle('hidden', state !== 'player');
}

async function launchQuiz(category, difficulty, { simulateFailure = false } = {}) {
  lastLaunchConfig = { category, difficulty };
  switchView('quiz');
  setQuizSubstate('loading');
  els.loadingStatusText.textContent = `Loading ${category} (${difficulty}) questions asynchronously...`;

  try {
    const questions = await loadQuizQuestions(category, difficulty, {
      delayMs: 600,
      simulateFailure
    });

    const durationSeconds = DIFFICULTY_TIME_LIMITS[difficulty] || 120;
    setQuizSubstate('player');
    els.loadSuccessBadge.textContent = 'Questions Loaded ✓';

    quizEngine.startNewSession({
      category,
      difficulty,
      durationSeconds,
      questions
    });
  } catch (err) {
    els.quizErrorMessage.textContent = err.message || 'Could not load quiz questions.';
    setQuizSubstate('error');
  }
}

function renderQuizSnapshot(snapshot) {
  const {
    category,
    difficulty,
    remainingSeconds,
    questions,
    currentIndex,
    userAnswers,
    answeredCount,
    progressPercent
  } = snapshot;

  if (!questions.length) return;

  els.activeCategoryBadge.textContent = category;
  els.activeDifficultyBadge.textContent = difficulty;

  const totalQ = questions.length;
  els.questionCounterText.textContent = `Question ${currentIndex + 1} of ${totalQ} (${answeredCount}/${totalQ} answered)`;
  els.progressPercentText.textContent = `${progressPercent}%`;
  els.progressBarFill.style.width = `${progressPercent}%`;
  els.progressBarTrack.setAttribute('aria-valuenow', String(progressPercent));

  renderTimerDisplay(remainingSeconds);

  els.questionNavStrip.innerHTML = '';
  questions.forEach((_, idx) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'q-dot';
    dot.textContent = String(idx + 1);
    dot.setAttribute('aria-label', `Go to question ${idx + 1}`);

    if (userAnswers[idx] !== null) dot.classList.add('answered');
    if (idx === currentIndex) dot.classList.add('current');

    dot.addEventListener('click', () => quizEngine.goToQuestion(idx));
    els.questionNavStrip.appendChild(dot);
  });

  const currentQ = questions[currentIndex];
  const selectedAns = userAnswers[currentIndex];
  const hasAnswered = selectedAns !== null;

  els.questionPrompt.textContent = currentQ.question;
  els.optionsContainer.innerHTML = '';

  currentQ.options.forEach((optText, optIdx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'option-btn';
    btn.disabled = hasAnswered;

    if (hasAnswered) {
      if (optIdx === selectedAns && optIdx === currentQ.correctIndex) {
        btn.classList.add('selected-correct');
      } else if (optIdx === selectedAns && optIdx !== currentQ.correctIndex) {
        btn.classList.add('selected-incorrect');
      } else if (optIdx === currentQ.correctIndex) {
        btn.classList.add('reveal-correct');
      }
    }

    btn.innerHTML = `
      <span class="option-key">${OPTION_LETTERS[optIdx]}</span>
      <span>${optText}</span>
    `;

    btn.addEventListener('click', () => {
      const recorded = quizEngine.selectAnswer(optIdx);
      if (!recorded) {
        showToast('Answer already submitted for this question.');
      }
    });

    els.optionsContainer.appendChild(btn);
  });

  if (hasAnswered) {
    const isRight = selectedAns === currentQ.correctIndex;
    els.answerFeedback.classList.remove('hidden', 'correct', 'incorrect');
    els.answerFeedback.classList.add(isRight ? 'correct' : 'incorrect');
    els.answerFeedback.innerHTML = isRight
      ? `<strong>Correct!</strong> ${currentQ.explanation}`
      : `<strong>Incorrect.</strong> Correct answer: <strong>${currentQ.options[currentQ.correctIndex]}</strong>. ${currentQ.explanation}`;
  } else {
    els.answerFeedback.classList.add('hidden');
  }

  els.prevQuestionBtn.disabled = currentIndex === 0;
  els.nextQuestionBtn.disabled = currentIndex === totalQ - 1;
}

function openSubmitConfirmation() {
  const snap = quizEngine.getSnapshot();
  const unanswered = snap.questions.length - snap.answeredCount;
  els.confirmModalBody.textContent =
    unanswered > 0
      ? `You have ${unanswered} unanswered question(s). Submit and grade your quiz now?`
      : 'All questions answered! Submit and view your final score?';
  els.confirmModal.classList.remove('hidden');
}

function closeSubmitConfirmation() {
  els.confirmModal.classList.add('hidden');
}

function finalizeAndShowResults() {
  closeSubmitConfirmation();
  const finishedData = quizEngine.finishQuiz();
  storage.clearActiveSession();

  const results = calculateQuizResults(finishedData);
  const feedback = getPerformanceFeedback(results.percentage);
  lastCompletedResults = {
    ...results,
    category: finishedData.category,
    difficulty: finishedData.difficulty
  };
  lastLaunchConfig = {
    category: finishedData.category,
    difficulty: finishedData.difficulty
  };

  const { isNewBest } = storage.recordQuizResult({
    category: finishedData.category,
    difficulty: finishedData.difficulty,
    score: results.score,
    maxScore: results.maxScore,
    percentage: results.percentage,
    timeTakenSeconds: results.timeTakenSeconds
  });

  els.resultBadge.textContent = isNewBest ? `🏆 New Best • ${feedback.badge}` : feedback.badge;
  els.resultMessage.textContent = feedback.message;
  els.resultPercentage.textContent = `${results.percentage}%`;
  els.resultScorePoints.textContent = `${results.score} / ${results.maxScore}`;
  els.resultTimeTaken.textContent = formatSecondsToMMSS(results.timeTakenSeconds);

  els.resTotal.textContent = String(results.totalQuestions);
  els.resCorrect.textContent = String(results.correctCount);
  els.resIncorrect.textContent = String(results.incorrectCount);
  els.resUnanswered.textContent = String(results.unansweredCount);

  els.reviewPanel.classList.add('hidden');
  els.reviewList.innerHTML = '';

  switchView('result');
}

function renderAnswerReview() {
  if (!lastCompletedResults) return;

  els.reviewList.innerHTML = lastCompletedResults.reviewItems
    .map((item) => {
      const userText = item.isAnswered
        ? `${OPTION_LETTERS[item.selectedIndex]}. ${item.options[item.selectedIndex]}`
        : 'Unanswered';
      const correctText = `${OPTION_LETTERS[item.correctIndex]}. ${item.options[item.correctIndex]}`;

      const statusClass = !item.isAnswered
        ? 'text-warning'
        : item.isCorrect
          ? 'text-success'
          : 'text-danger';

      return `
        <article class="review-item glass-card">
          <p class="review-q-title">Q${item.index + 1}. ${item.question}</p>
          <div class="review-meta">
            <span class="${statusClass}">Your Answer: ${userText}</span>
            <span class="text-success">Correct Answer: ${correctText}</span>
            <span>${item.explanation}</span>
          </div>
        </article>
      `;
    })
    .join('');

  els.reviewPanel.classList.toggle('hidden');
  if (!els.reviewPanel.classList.contains('hidden')) {
    els.reviewPanel.scrollIntoView({ behavior: 'smooth' });
  }
}

function bindEvents() {
  els.themeToggleBtn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });

  const goHomeTop = () => {
    setActiveNav('home');
    switchView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  els.brandLogoBtn.addEventListener('click', (e) => {
    e.preventDefault();
    goHomeTop();
  });

  els.navLinks.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.nav;
      setActiveNav(target);
      switchView('home');

      if (target === 'categories') {
        document.getElementById('categoriesSection')?.scrollIntoView({ behavior: 'smooth' });
      } else if (target === 'leaderboard') {
        document.getElementById('leaderboardSection')?.scrollIntoView({ behavior: 'smooth' });
      } else if (target === 'about') {
        document.getElementById('aboutSection')?.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  });

  const startFromSelector = () => {
    const category = els.categorySelect.value;
    const difficulty = els.difficultySelect.value;
    launchQuiz(category, difficulty);
  };

  els.navStartBtn.addEventListener('click', startFromSelector);
  els.heroStartBtn.addEventListener('click', startFromSelector);

  els.resumeQuizBtn.addEventListener('click', () => {
    const saved = storage.getActiveSession();
    if (!saved) return;
    lastLaunchConfig = { category: saved.category, difficulty: saved.difficulty };
    switchView('quiz');
    setQuizSubstate('player');
    els.loadSuccessBadge.textContent = 'Session Restored ✓';
    quizEngine.restoreSession(saved);
  });

  els.discardSavedBtn.addEventListener('click', () => {
    storage.clearActiveSession();
    checkSavedSessionBanner();
    showToast('Saved quiz session discarded.');
  });

  els.quitQuizBtn.addEventListener('click', () => {
    const snap = quizEngine.getSnapshot();
    if (!snap.isFinished && snap.questions.length > 0) {
      storage.saveActiveSession(snap);
    }
    quizEngine.stopTimer();
    setActiveNav('home');
    switchView('home');
    showToast('Quiz progress saved. Resume anytime from Home.');
  });

  els.retryLoadBtn.addEventListener('click', () => {
    launchQuiz(lastLaunchConfig.category, lastLaunchConfig.difficulty, { simulateFailure: false });
  });

  els.backHomeFromErrorBtn.addEventListener('click', goHomeTop);

  els.prevQuestionBtn.addEventListener('click', () => quizEngine.prevQuestion());
  els.nextQuestionBtn.addEventListener('click', () => quizEngine.nextQuestion());
  els.submitQuizBtn.addEventListener('click', openSubmitConfirmation);
  els.cancelSubmitBtn.addEventListener('click', closeSubmitConfirmation);
  els.confirmSubmitBtn.addEventListener('click', finalizeAndShowResults);

  els.restartQuizBtn.addEventListener('click', () => {
    launchQuiz(lastLaunchConfig.category, lastLaunchConfig.difficulty);
  });

  els.reviewAnswersBtn.addEventListener('click', renderAnswerReview);
  els.resultHomeBtn.addEventListener('click', goHomeTop);

  els.clearLeaderboardBtn.addEventListener('click', () => {
    storage.clearLeaderboard();
    refreshHomeSummary();
    showToast('Leaderboard and best score cleared.');
  });
}

function initApp() {
  applyTheme(storage.getSavedTheme());
  renderCategories();
  refreshHomeSummary();
  checkSavedSessionBanner();
  bindEvents();
}

initApp();