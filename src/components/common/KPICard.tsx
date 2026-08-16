import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

interface KPICardProps {
  title: string;
  value: string | number;
  change: number; // percentage
  changeLabel?: string;
  icon: React.ElementType;
  colorTheme?: 'cyan' | 'rose' | 'amber' | 'emerald';
  badgeText?: string;
}

export const KPICard: React.FC<KPICardProps> = ({
  title,
  value,
  change,
  changeLabel = 'vs last hour',
  icon: Icon,
  colorTheme = 'cyan',
  badgeText
}) => {
  const isPositive = change >= 0;

  const themeStyles = {
    cyan: {
      bg: 'from-cyan-950/30 to-slate-900',
      border: 'border-cyan-500/20 hover:border-cyan-500/50',
      iconBg: 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400',
      text: 'text-cyan-400'
    },
    rose: {
      bg: 'from-rose-950/30 to-slate-900',
      border: 'border-rose-500/20 hover:border-rose-500/50',
      iconBg: 'bg-rose-500/10 border-rose-500/30 text-rose-400',
      text: 'text-rose-400'
    },
    amber: {
      bg: 'from-amber-950/30 to-slate-900',
      border: 'border-amber-500/20 hover:border-amber-500/50',
      iconBg: 'bg-amber-500/10 border-amber-500/30 text-amber-400',
      text: 'text-amber-400'
    },
    emerald: {
      bg: 'from-emerald-950/30 to-slate-900',
      border: 'border-emerald-500/20 hover:border-emerald-500/50',
      iconBg: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400',
      text: 'text-emerald-400'
    }
  };

  const style = themeStyles[colorTheme];

  return (
    <div className={`p-4 lg:p-5 rounded-2xl bg-gradient-to-b ${style.bg} border ${style.border} shadow-xl backdrop-blur-md transition-all duration-300 group hover:-translate-y-0.5`}>
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-mono font-medium text-slate-400 uppercase tracking-wide">
          {title}
        </span>
        <div className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-transform group-hover:scale-110 ${style.iconBg}`}>
          <Icon className="w-4 h-4" />
        </div>
      </div>

      <div className="flex items-baseline justify-between">
        <div className="font-mono text-2xl lg:text-3xl font-extrabold text-white tracking-tight">
          {value}
        </div>
        {badgeText && (
          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-800">
            {badgeText}
          </span>
        )}
      </div>

      <div className="mt-3 pt-2 border-t border-slate-800/60 flex items-center justify-between text-xs">
        <div className={`flex items-center space-x-1 font-mono font-semibold text-[11px] ${
          colorTheme === 'rose'
            ? (isPositive ? 'text-rose-400' : 'text-emerald-400')
            : (isPositive ? 'text-emerald-400' : 'text-slate-400')
        }`}>
          {isPositive ? (
            <ArrowUpRight className="w-3.5 h-3.5" />
          ) : (
            <ArrowDownRight className="w-3.5 h-3.5" />
          )}
          <span>{Math.abs(change)}%</span>
        </div>
        <span className="text-[10px] text-slate-500 font-sans">{changeLabel}</span>
      </div>
    </div>
  );
};
