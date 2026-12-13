// Flashcard progress lives in the browser's localStorage, so it stays on one device and browser.
const KEY = 'hrm-known';

export function loadProgress() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function saveProgress(progress) {
  try {
    localStorage.setItem(KEY, JSON.stringify(progress));
  } catch {
    /* storage can be unavailable (private mode); the app still works without it */
  }
}
