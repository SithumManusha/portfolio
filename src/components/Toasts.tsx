import { usePortfolio } from './../context/PortfolioContext';

export function Toasts() {
  const { toasts } = usePortfolio();
  return (
    <>
      {/* Toast Notifications */}
      <div id="toast-container">
        {toasts.map(toast => (
          <div key={toast.id} className={`toast toast-${toast.type} show`} style={{ position: 'relative', overflow: 'hidden' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <i className={`fa-solid ${
                toast.type === 'success' ? 'fa-circle-check' :
                toast.type === 'info' ? 'fa-circle-info' :
                'fa-circle-exclamation'
              }`}></i>
              <span>{toast.message}</span>
            </div>
            <div className="toast-progress-bar" />
          </div>
        ))}
      </div>
    </>
  );
}
