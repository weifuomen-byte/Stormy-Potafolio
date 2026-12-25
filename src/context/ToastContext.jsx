import React, { createContext, useContext, useState, useCallback } from 'react';
import { Check, Info } from 'lucide-react';
import './Toast.css';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="mono-toast-stack" aria-live="polite">
        {toasts.map((toast) => (
          <div key={toast.id} className="mono-toast-item">
            <span className="mono-toast-icon">
              {toast.type === 'success' ? <Check size={14} strokeWidth={2.5} /> : <Info size={14} strokeWidth={2.5} />}
            </span>
            <span className="mono-toast-msg">{toast.message}</span>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}
