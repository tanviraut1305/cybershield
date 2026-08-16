import React from 'react';
import { ShieldAlert } from 'lucide-react';

interface RiskMeterProps {
  score: number; // 0 - 100
  confidence?: number; // e.g. 96
  size?: 'sm' | 'md' | 'lg';
}

export const RiskMeter: React.FC<RiskMeterProps> = ({ score, confidence = 96, size = 'md' }) => {
  // Determine color theme based on risk score
  const getScoreColor = (s: number) => {
    if (s >= 80) return { stroke: '#ef4444', text: 'text-rose-500', bg: 'bg-rose-950/30', border: 'border-rose-800/40' };
    if (s >= 60) return { stroke: '#f97316', text: 'text-orange-400', bg: 'bg-orange-950/30', border: 'border-orange-800/40' };
    if (s >= 40) return { stroke: '#f59e0b', text: 'text-amber-400', bg: 'bg-amber-950/30', border: 'border-amber-800/40' };
    return { stroke: '#10b981', text: 'text-emerald-400', bg: 'bg-emerald-950/30', border: 'border-emerald-800/40' };
  };

  const colors = getScoreColor(score);
  const radius = size === 'lg' ? 68 : size === 'md' ? 52 : 36;
  const strokeWidth = size === 'lg' ? 10 : size === 'md' ? 8 : 6;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className={`flex flex-col items-center justify-center p-4 rounded-2xl bg-slate-900/90 border ${colors.border} shadow-xl relative overflow-hidden`}>
      {/* Background ambient glow */}
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none transition-all duration-500"
        style={{ backgroundColor: colors.stroke }}
      />

      <div className="relative flex items-center justify-center">
        <svg 
          className="transform -rotate-90" 
          width={radius * 2 + strokeWidth * 2} 
          height={radius * 2 + strokeWidth * 2}
        >
          {/* Track Circle */}
          <circle
            cx={radius + strokeWidth}
            cy={radius + strokeWidth}
            r={radius}
            stroke="#1e293b"
            strokeWidth={strokeWidth}
            fill="transparent"
          />
          {/* Progress Circle */}
          <circle
            cx={radius + strokeWidth}
            cy={radius + strokeWidth}
            r={radius}
            stroke={colors.stroke}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            fill="transparent"
            className="transition-all duration-1000 ease-out"
          />
        </svg>

        {/* Center Score Readout */}
        <div className="absolute flex flex-col items-center justify-center text-center">
          <span className={`font-mono font-black ${size === 'lg' ? 'text-3xl' : size === 'md' ? 'text-2xl' : 'text-lg'} ${colors.text}`}>
            {score}
          </span>
          <span className="text-[10px] font-mono font-semibold text-slate-400 uppercase tracking-widest -mt-1">
            / 100 RISK
          </span>
        </div>
      </div>

      <div className="mt-3 flex items-center space-x-3 text-xs">
        <div className="flex items-center space-x-1 font-mono text-slate-300">
          <ShieldAlert className="w-3.5 h-3.5 text-cyan-400" />
          <span>AI Confidence:</span>
          <span className="font-bold text-cyan-400">{confidence}%</span>
        </div>
      </div>
    </div>
  );
};
