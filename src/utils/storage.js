// Small wrapper around window.localStorage so App.jsx never has to
// worry about JSON parsing errors, quota errors, or a first-ever run
// where the key doesn't exist yet.

const STORAGE_KEY = "ada_campaigns";

/**
 * Reads campaigns from localStorage.
 * @returns {Array|null} the saved array, or null if nothing is saved yet / it's corrupted.
 */
export function loadCampaigns() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : null;
  } catch (error) {
    console.error("Failed to read campaigns from localStorage:", error);
    return null;
  }
}

/**
 * Persists the full campaigns array to localStorage.
 * @param {Array} campaigns
 */
export function saveCampaigns(campaigns) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(campaigns));
  } catch (error) {
    console.error("Failed to save campaigns to localStorage:", error);
  }
}
