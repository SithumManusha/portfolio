/** "⌘K" on Apple devices, "Ctrl K" everywhere else. */
export function shortcutLabel(): string {
  if (typeof navigator === 'undefined') return 'Ctrl K';
  const p = (navigator as Navigator & { userAgentData?: { platform?: string } }).userAgentData?.platform || navigator.platform || navigator.userAgent;
  return /mac|iphone|ipad|ipod/i.test(p) ? '⌘K' : 'Ctrl K';
}
