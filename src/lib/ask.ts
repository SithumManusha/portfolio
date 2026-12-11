import { localAnswer } from '../data/knowledge';

export interface ChatMessage {
  role: 'user' | 'assistant';
  text: string;
  offline?: boolean;
}

/** Asks the /api/ask assistant; falls back to an offline search of the site's facts. */
export async function askPortfolio(question: string, history: ChatMessage[]): Promise<ChatMessage> {
  try {
    const r = await fetch('/api/ask', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question, history: history.map(({ role, text }) => ({ role, text })) })
    });
    if (r.status === 429) {
      return { role: 'assistant', text: 'Too many questions in a minute. Please wait a moment and try again.' };
    }
    const type = r.headers.get('content-type') || '';
    if (r.ok && type.includes('application/json')) {
      const data = await r.json();
      if (typeof data.answer === 'string' && data.answer) return { role: 'assistant', text: data.answer };
    }
  } catch {
    /* fall through to offline answer */
  }
  return { role: 'assistant', text: localAnswer(question), offline: true };
}
