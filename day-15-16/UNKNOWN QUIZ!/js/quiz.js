/**
 * js/quiz.js
 * QuizEngine managing active quiz questions, answer locking, navigation,
 * progress calculation, and timer events.
 */

import QuizTimer from './timer.js';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export class QuizEngine {
  constructor({ onStateChange, onTick, onAutoSubmit } = {}) {
    this.onStateChange = onStateChange;
    this.onTick = onTick;
    this.onAutoSubmit = onAutoSubmit;

    this.category = 'JavaScript';
    this.difficulty = 'Medium';
    this.durationSeconds = 120;
    this.questions = [];
    this.currentIndex = 0;
    this.userAnswers = [];
    this.isFinished = false;

    this.timer = new QuizTimer({
      durationSeconds: this.durationSeconds,
      onTick: (remaining) => {
        if (this.onTick) {
          this.onTick(remaining, this.getSnapshot());
        }
      },
      onExpire: () => {
        if (!this.isFinished && this.onAutoSubmit) {
          this.onAutoSubmit();
        }
      }
    });
  }

  startNewSession({ category, difficulty, durationSeconds, questions }) {
    this.category = category;
    this.difficulty = difficulty;
    this.durationSeconds = durationSeconds;
    this.questions = questions;
    this.currentIndex = 0;
    this.userAnswers = new Array(questions.length).fill(null);
    this.isFinished = false;

    this.timer.reset(durationSeconds);
    this.timer.start(durationSeconds);
    this.emit();
  }

  restoreSession(savedSession) {
    this.category = savedSession.category;
    this.difficulty = savedSession.difficulty;
    this.durationSeconds = savedSession.durationSeconds;
    this.questions = savedSession.questions;
    this.currentIndex = savedSession.currentIndex || 0;
    this.userAnswers = Array.isArray(savedSession.userAnswers)
      ? [...savedSession.userAnswers]
      : new Array(savedSession.questions.length).fill(null);
    this.isFinished = false;

    const remaining =
      typeof savedSession.remainingSeconds === 'number'
        ? savedSession.remainingSeconds
        : this.durationSeconds;

    this.timer.reset(this.durationSeconds);
    this.timer.start(remaining);
    this.emit();
  }

  selectAnswer(optionIndex) {
    if (this.isFinished) return false;
    if (this.userAnswers[this.currentIndex] !== null) {
      return false;
    }

    this.userAnswers[this.currentIndex] = optionIndex;
    this.emit();
    return true;
  }

  goToQuestion(index) {
    if (index < 0 || index >= this.questions.length) return;
    this.currentIndex = index;
    this.emit();
  }

  nextQuestion() {
    if (this.currentIndex < this.questions.length - 1) {
      this.currentIndex += 1;
      this.emit();
    }
  }

  prevQuestion() {
    if (this.currentIndex > 0) {
      this.currentIndex -= 1;
      this.emit();
    }
  }

  finishQuiz() {
    this.isFinished = true;
    this.timer.stop();
    return {
      category: this.category,
      difficulty: this.difficulty,
      questions: this.questions,
      userAnswers: [...this.userAnswers],
      timeTakenSeconds: this.timer.getElapsedSeconds()
    };
  }

  stopTimer() {
    this.timer.stop();
  }

  getAnsweredCount() {
    return this.userAnswers.filter((ans) => ans !== null).length;
  }

  getProgressPercent() {
    if (!this.questions.length) return 0;
    return Math.round((this.getAnsweredCount() / this.questions.length) * 100);
  }

  getSnapshot() {
    return {
      category: this.category,
      difficulty: this.difficulty,
      durationSeconds: this.durationSeconds,
      remainingSeconds: this.timer.remainingSeconds,
      questions: this.questions,
      currentIndex: this.currentIndex,
      userAnswers: [...this.userAnswers],
      answeredCount: this.getAnsweredCount(),
      progressPercent: this.getProgressPercent(),
      isFinished: this.isFinished
    };
  }

  emit() {
    if (this.onStateChange) {
      this.onStateChange(this.getSnapshot());
    }
  }
}

export { OPTION_LETTERS };
export default QuizEngine;