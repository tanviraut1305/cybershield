import React from 'react';
import { useSecurity } from '../../context/SecurityContext';
import { CheckCircle2, AlertTriangle, Info, XCircle, X } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useSecurity();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 space-y-2 max-w-sm w-full px-4">
      {toasts.map(t => {
        const icons = {
          info: <Info className="w-5 h-5 text-cyan-400" />,
          success: <CheckCircle2 className="w-5 h-5 text-emerald-400" />,
          warning: <AlertTriangle className="w-5 h-5 text-amber-400" />,
          error: <XCircle className="w-5 h-5 text-rose-400" />,
        };

        const borderStyles = {
          info: 'border-cyan-500/40 bg-slate-900/95 text-cyan-200',
          success: 'border-emerald-500/40 bg-slate-900/95 text-emerald-200',
          warning: 'border-amber-500/40 bg-slate-900/95 text-amber-200',
          error: 'border-rose-500/40 bg-slate-900/95 text-rose-200',
        };

        return (
          <div
            key={t.id}
            className={`p-3.5 rounded-2xl border shadow-2xl backdrop-blur-xl flex items-start justify-between space-x-3 transition-all duration-300 animate-slide-in ${borderStyles[t.type]}`}
          >
            <div className="flex items-start space-x-3">
              <div className="mt-0.5">{icons[t.type]}</div>
              <div>
                <h4 className="text-xs font-extrabold text-slate-100">{t.title}</h4>
                <p className="text-[11px] text-slate-300 mt-0.5 leading-snug">{t.message}</p>
                <span className="text-[9px] text-slate-500 font-mono mt-1 block">{t.timestamp}</span>
              </div>
            </div>
            <button
              onClick={() => removeToast(t.id)}
              className="text-slate-400 hover:text-white p-1 rounded-lg transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
