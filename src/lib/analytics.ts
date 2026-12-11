import { track } from '@vercel/analytics';

/** Custom events show in Vercel Web Analytics on Pro/Enterprise plans; on Hobby they are ignored. */
export function trackEvent(name: string, data?: Record<string, string | number | boolean | null>) {
  try {
    track(name, data);
  } catch {
    /* analytics must never break the page */
  }
}
