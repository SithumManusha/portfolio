/** Festive season: 1 December to 6 January (inclusive). Turns itself off after that. */
export function isFestiveSeason(now = new Date()): boolean {
  const m = now.getMonth(); // 0 = Jan, 11 = Dec
  const d = now.getDate();
  return m === 11 || (m === 0 && d <= 6);
}

const KEY = 'portfolio-festive-off';

export function festiveDismissed(): boolean {
  try { return localStorage.getItem(KEY) === String(new Date().getFullYear()); } catch { return false; }
}

export function dismissFestive() {
  try { localStorage.setItem(KEY, String(new Date().getFullYear())); } catch { /* ignore */ }
}

/** Year the greeting wishes for: December -> next year, early January -> this year. */
export function newYear(now = new Date()): number {
  return now.getMonth() === 11 ? now.getFullYear() + 1 : now.getFullYear();
}
