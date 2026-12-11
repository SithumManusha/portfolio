import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { usePortfolio } from '../../context/PortfolioContext';
import { allCertifications, projectsData, skillsCategories } from '../../data';
import { profile } from '../../data/profile';
import { askPortfolio } from '../../lib/ask';
import { trackEvent } from '../../lib/analytics';

interface Line {
  kind: 'in' | 'out' | 'err';
  text: string;
}

const PROMPT = 'sithum@portfolio:~$';

const HELP = [
  'Available commands:',
  '  about            who Sithum is and when he can start',
  '  projects         list projects',
  '  open <n|name>    open a project, e.g. "open 1" or "open swiftdrop"',
  '  skills           technical stack',
  '  education        degrees and results',
  '  certs            certifications',
  '  ask <question>   ask the portfolio assistant',
  '  cv               preview the CV        download   download the CV',
  '  contact          email, phone and links',
  '  github | linkedin   open profile',
  '  theme            switch light/dark',
  '  clear            clear the screen      exit   close the terminal'
].join('\n');

export function TerminalMode() {
  const { setIsTerminalOpen, setActiveProjectId, setIsCvPreviewOpen, toggleTheme } = usePortfolio();
  const [lines, setLines] = useState<Line[]>([
    { kind: 'out', text: `Welcome to ${profile.name}'s portfolio terminal.\nType "help" to see commands. Press Esc or type "exit" to leave.` }
  ]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const [busy, setBusy] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => { inputRef.current?.focus(); }, []);
  useEffect(() => { bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight }); }, [lines, busy]);

  const print = (text: string, kind: Line['kind'] = 'out') => setLines(prev => [...prev, { kind, text }]);

  const findProject = (arg: string) => {
    const n = Number(arg);
    if (Number.isInteger(n) && n >= 1 && n <= projectsData.length) return projectsData[n - 1];
    const q = arg.toLowerCase();
    return projectsData.find(p => p.id.includes(q) || p.title.toLowerCase().includes(q));
  };

  const run = async (raw: string) => {
    const cmdLine = raw.trim();
    setLines(prev => [...prev, { kind: 'in', text: cmdLine }]);
    if (!cmdLine) return;
    setHistory(prev => [...prev, cmdLine]);
    setHistIdx(-1);
    const [cmd, ...rest] = cmdLine.split(/\s+/);
    const arg = rest.join(' ');
    trackEvent('Terminal Command', { command: cmd.toLowerCase() });

    switch (cmd.toLowerCase()) {
      case 'help':
      case '?':
        return print(HELP);
      case 'about':
      case 'whoami':
        return print(`${profile.name}\n${profile.headline}\n${profile.availability}\nBased in ${profile.location}.`);
      case 'projects':
      case 'ls':
        return print(projectsData.map((p, i) => `  ${i + 1}. ${p.title} (${p.teamBadge?.type === 'solo' ? 'individual' : 'team'}${p.liveUrl ? ', live' : ''})`).join('\n') + '\n\nType "open <number>" for details.');
      case 'open':
      case 'cat': {
        const p = arg ? findProject(arg) : undefined;
        if (!p) return print(`Project not found: "${arg}". Type "projects" to list them.`, 'err');
        print(`Opening ${p.title}...`);
        setIsTerminalOpen(false);
        setActiveProjectId(p.detailsId);
        return;
      }
      case 'skills':
      case 'stack':
        return print(skillsCategories.map(c => `${c.title}:\n  ${c.skills.map(s => s.name).join(', ')}`).join('\n'));
      case 'education':
        return print(profile.education.map(e => `• ${e}`).join('\n'));
      case 'certs':
      case 'certifications':
        return print(allCertifications.map(c => `• ${c.title} (${c.issuer}, ${c.date})`).join('\n'));
      case 'contact': {
        const c = profile.contact;
        return print(`Email:    ${c.email}\nPhone:    ${c.phone}\nLinkedIn: ${c.linkedin}\nGitHub:   ${c.github}`);
      }
      case 'github':
        window.open(profile.contact.github, '_blank', 'noopener');
        return print('Opening GitHub in a new tab...');
      case 'linkedin':
        window.open(profile.contact.linkedin, '_blank', 'noopener');
        return print('Opening LinkedIn in a new tab...');
      case 'cv':
      case 'resume':
        setIsTerminalOpen(false);
        setIsCvPreviewOpen(true);
        return;
      case 'download':
        window.open('/Sithum_Manusha_SE_CV.pdf', '_blank', 'noopener');
        trackEvent('CV Download', { from: 'terminal' });
        return print('Opening the CV PDF...');
      case 'theme':
        toggleTheme();
        return print('Theme switched.');
      case 'ask': {
        if (!arg) return print('Usage: ask <question>, e.g. ask when can he start?', 'err');
        setBusy(true);
        const reply = await askPortfolio(arg, []);
        setBusy(false);
        return print(reply.text);
      }
      case 'clear':
        setLines([]);
        return;
      case 'exit':
      case 'quit':
        setIsTerminalOpen(false);
        return;
      case 'sudo':
        return print('Nice try. Hiring him is the only privilege escalation needed.');
      default:
        return print(`command not found: ${cmd}. Type "help".`, 'err');
    }
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp' && history.length) {
      e.preventDefault();
      const i = histIdx === -1 ? history.length - 1 : Math.max(0, histIdx - 1);
      setHistIdx(i);
      setInput(history[i]);
    } else if (e.key === 'ArrowDown' && histIdx !== -1) {
      e.preventDefault();
      const i = histIdx + 1;
      if (i >= history.length) { setHistIdx(-1); setInput(''); } else { setHistIdx(i); setInput(history[i]); }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const all = ['help', 'about', 'projects', 'open', 'skills', 'education', 'certs', 'ask', 'cv', 'download', 'contact', 'github', 'linkedin', 'theme', 'clear', 'exit'];
      const match = all.filter(c => c.startsWith(input.trim()));
      if (match.length === 1) setInput(match[0] + ' ');
    }
  };

  return (
    <motion.div className="term-backdrop" onClick={() => setIsTerminalOpen(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <motion.div
        className="term-window"
        role="dialog"
        aria-label="Terminal mode"
        onClick={e => { e.stopPropagation(); inputRef.current?.focus(); }}
        initial={{ y: 30, scale: 0.98 }}
        animate={{ y: 0, scale: 1 }}
        exit={{ y: 30, scale: 0.98 }}
        transition={{ duration: 0.2 }}
      >
        <div className="term-bar">
          <span className="browser-dot browser-dot-red" onClick={() => setIsTerminalOpen(false)} role="button" aria-label="Close terminal" />
          <span className="browser-dot browser-dot-yellow" />
          <span className="browser-dot browser-dot-green" />
          <span className="term-title">sithum@portfolio — bash</span>
          <button type="button" className="term-close" onClick={() => setIsTerminalOpen(false)} aria-label="Close terminal"><i className="fa-solid fa-xmark" /></button>
        </div>
        <div className="term-body" ref={bodyRef}>
          {lines.map((l, i) => (
            <pre key={i} className={`term-line term-${l.kind}`}>{l.kind === 'in' ? <><span className="term-prompt">{PROMPT}</span> {l.text}</> : l.text}</pre>
          ))}
          {busy && <pre className="term-line term-out">thinking...</pre>}
          <form className="term-input-row" onSubmit={e => { e.preventDefault(); const v = input; setInput(''); run(v); }}>
            <span className="term-prompt">{PROMPT}</span>
            <input
              ref={inputRef}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={onKeyDown}
              aria-label="Terminal command"
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              disabled={busy}
            />
          </form>
        </div>
      </motion.div>
    </motion.div>
  );
}
