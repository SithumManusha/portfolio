/** Festive season: 1 December to 6 January (inclusive). Turns itself off after that. */
export function isFestiveSeason(now = new Date()): boolean {
  const m = now.getMonth(); // 0 = Jan, 11 = Dec
  const d = now.getDate();
  return m === 11 || (m === 0 && d <= 6);
}
