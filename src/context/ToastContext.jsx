import React, { createContext, useCallback, useContext, useState } from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

const ToastContext = createContext(null);

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const addToast = useCallback(
    (message, type = 'info', duration = 4200) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev, { id, message, type }]);
      if (duration > 0) {
        setTimeout(() => removeToast(id), duration);
      }
    },
    [removeToast]
  );

  const toast = {
    success: (msg) => addToast(msg, 'success'),
    error: (msg) => addToast(msg, 'error', 5500),
    info: (msg) => addToast(msg, 'info'),
  };

  return (
    <ToastContext.Provider value={toast}>
      {children}
      {toasts.length > 0 && (
        <div className="toast-container" role="region" aria-label="Notifications">
          {toasts.map((item) => (
            <div key={item.id} className={`toast-item toast-item--${item.type}`}>
              <span style={{ flexShrink: 0, marginTop: '1px' }}>
                {item.type === 'success' && (
                  <CheckCircle2 size={18} color="var(--status-success-text)" />
                )}
                {item.type === 'error' && (
                  <AlertCircle size={18} color="var(--status-danger-text)" />
                )}
                {item.type === 'info' && <Info size={18} color="var(--gold-600)" />}
              </span>
              <span style={{ flex: 1, lineHeight: 1.45 }}>{item.message}</span>
              <button
                onClick={() => removeToast(item.id)}
                aria-label="Dismiss notification"
                style={{ color: 'var(--text-muted)', padding: '2px' }}
              >
                <X size={15} />
              </button>
            </div>
          ))}
        </div>
      )}
    </ToastContext.Provider>
  );
};

export const useToastContext = () => {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('useToastContext must be used within a ToastProvider');
  }
  return ctx;
};
