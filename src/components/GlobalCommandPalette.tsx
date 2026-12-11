import { CommandPalette } from './CommandPalette';
import { projectsData } from './../data';
import { usePortfolio } from './../context/PortfolioContext';

export function GlobalCommandPalette() {
  const { theme, isCommandPaletteOpen, setIsCommandPaletteOpen, setProjectSlideIndex, showToast, toggleTheme, handleDownloadCV, setIsCvPreviewOpen, setActiveProjectId, setActiveBugAuditId, openAsk, openTerminal } = usePortfolio();
  return (
    <>
      {/* Global Command Palette (Ctrl + K / ⌘K) */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onSelectProject={(projId) => {
          const idx = projectsData.findIndex(p => p.id === projId);
          if (idx !== -1) setProjectSlideIndex(idx);
        }}
        onDownloadCV={handleDownloadCV}
        onPreviewCV={() => setIsCvPreviewOpen(true)}
        onOpenBugAudit={(auditId) => { setActiveProjectId(null); setActiveBugAuditId(auditId); }}
        toggleTheme={toggleTheme}
        theme={theme}
        showToast={showToast}
        onOpenAsk={() => openAsk()}
        onOpenTerminal={openTerminal}
      />
    </>
  );
}
