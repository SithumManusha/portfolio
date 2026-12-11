import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { usePortfolio } from '../../context/PortfolioContext';
import { askPortfolio, type ChatMessage } from '../../lib/ask';
import { trackEvent } from '../../lib/analytics';

const SUGGESTIONS = [
  'When can he start the internship?',
  'Which projects use Spring Boot?',
  'What did he build in Ruwanara?',
  'How do I contact him?'
];

const WELCOME: ChatMessage = {
  role: 'assistant',
  text: "Hi! I answer questions about Sithum's projects, skills, education and availability, using only what is on this site."
};

export function AskPortfolio() {
  const { setIsAskOpen, askSeed, setAskSeed } = usePortfolio();
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const send = async (raw: string) => {
    const question = raw.trim().slice(0, 400);
    if (!question || busy) return;
    const history = messages.filter(m => m !== WELCOME);
    setMessages(prev => [...prev, { role: 'user', text: question }]);
    setInput('');
    setBusy(true);
    trackEvent('Ask Question');
    const reply = await askPortfolio(question, history);
    setMessages(prev => [...prev, reply]);
    setBusy(false);
  };

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    if (askSeed) {
      send(askSeed);
      setAskSeed(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [askSeed]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, busy]);

  return (
    <motion.div
      className="ask-panel"
      role="dialog"
      aria-label="Ask my portfolio"
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 24, scale: 0.98 }}
      transition={{ duration: 0.22 }}
    >
      <div className="ask-head">
        <div>
          <strong><i className="fa-solid fa-wand-magic-sparkles" /> Ask my portfolio</strong>
          <span>Answers come only from this site</span>
        </div>
        <button type="button" className="ask-close" onClick={() => setIsAskOpen(false)} aria-label="Close assistant">
          <i className="fa-solid fa-xmark" />
        </button>
      </div>

      <div className="ask-list" ref={listRef} aria-live="polite">
        {messages.map((m, i) => (
          <div key={i} className={`ask-msg ask-${m.role}`}>
            {m.text}
            {m.offline && <span className="ask-note">Quick answer from the site's facts</span>}
          </div>
        ))}
        {busy && <div className="ask-msg ask-assistant ask-typing"><span /><span /><span /></div>}
        {messages.length === 1 && (
          <div className="ask-suggest">
            {SUGGESTIONS.map(s => (
              <button key={s} type="button" onClick={() => send(s)}>{s}</button>
            ))}
          </div>
        )}
      </div>

      <form className="ask-form" onSubmit={e => { e.preventDefault(); send(input); }}>
        <input
          ref={inputRef}
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Ask about skills, projects, availability..."
          maxLength={400}
          aria-label="Your question"
        />
        <button type="submit" disabled={busy || !input.trim()} aria-label="Send question">
          <i className="fa-solid fa-paper-plane" />
        </button>
      </form>
    </motion.div>
  );
}
