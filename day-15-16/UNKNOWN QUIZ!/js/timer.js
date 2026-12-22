/**
 * js/timer.js
 * Countdown timer utility and QuizTimer class.
 */

export function formatSecondsToMMSS(totalSeconds) {
  const safeSeconds = Math.max(0, Math.floor(Number(totalSeconds) || 0));
  const mins = Math.floor(safeSeconds / 60);
  const secs = safeSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default class QuizTimer {
  constructor({ durationSeconds = 120, onTick = null, onExpire = null } = {}) {
    this.durationSeconds = durationSeconds;
    this.remainingSeconds = durationSeconds;
    this.onTick = onTick;
    this.onExpire = onExpire;
    this.intervalId = null;
  }

  start(initialRemaining = null) {
    this.stop();

    if (typeof initialRemaining === 'number' && !Number.isNaN(initialRemaining)) {
      this.remainingSeconds = Math.max(0, Math.floor(initialRemaining));
    } else if (this.remainingSeconds <= 0) {
      this.remainingSeconds = this.durationSeconds;
    }

    if (this.onTick) {
      this.onTick(this.remainingSeconds);
    }

    if (this.remainingSeconds <= 0) {
      if (this.onExpire) this.onExpire();
      return;
    }

    this.intervalId = setInterval(() => {
      this.remainingSeconds = Math.max(0, this.remainingSeconds - 1);

      if (this.onTick) {
        this.onTick(this.remainingSeconds);
      }

      if (this.remainingSeconds <= 0) {
        this.stop();
        if (this.onExpire) {
          this.onExpire();
        }
      }
    }, 1000);
  }

  stop() {
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  reset(newDuration = this.durationSeconds) {
    this.stop();
    this.durationSeconds = newDuration;
    this.remainingSeconds = newDuration;
    if (this.onTick) {
      this.onTick(this.remainingSeconds);
    }
  }

  getElapsedSeconds() {
    return Math.max(0, this.durationSeconds - this.remainingSeconds);
  }
}