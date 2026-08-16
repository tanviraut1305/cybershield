import React from 'react';
import type { SeverityLevel, ThreatStatus } from '../../types/security';

interface SeverityBadgeProps {
  severity: SeverityLevel;
}

export const SeverityBadge: React.FC<SeverityBadgeProps> = ({ severity }) => {
  const styles: Record<SeverityLevel, string> = {
    Critical: 'bg-rose-950/80 text-rose-400 border-rose-800/80 shadow-rose-950/50',
    High: 'bg-orange-950/80 text-orange-400 border-orange-800/80 shadow-orange-950/50',
    Medium: 'bg-amber-950/80 text-amber-400 border-amber-800/80 shadow-amber-950/50',
    Low: 'bg-cyan-950/80 text-cyan-400 border-cyan-800/80 shadow-cyan-950/50',
  };

  return (
    <span className={`text-[10px] font-mono font-extrabold uppercase px-2.5 py-0.5 rounded-full border shadow-sm ${styles[severity]}`}>
      {severity}
    </span>
  );
};

interface StatusBadgeProps {
  status: ThreatStatus;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const styles: Record<ThreatStatus, string> = {
    'Under Analysis': 'bg-indigo-950/80 text-indigo-300 border-indigo-800/80',
    'Action Required': 'bg-amber-950/80 text-amber-400 border-amber-800/80 animate-pulse',
    'Prevention Active': 'bg-cyan-950/80 text-cyan-300 border-cyan-700/80',
    'Mitigated': 'bg-emerald-950/80 text-emerald-400 border-emerald-800/80',
    'Contained': 'bg-emerald-950/80 text-emerald-300 border-emerald-700/80',
    'Investigating': 'bg-slate-900 text-slate-300 border-slate-700',
  };

  return (
    <span className={`text-[10px] font-mono font-semibold px-2.5 py-0.5 rounded-full border ${styles[status]}`}>
      {status}
    </span>
  );
};
