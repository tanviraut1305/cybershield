import React from 'react';
import { CheckCircle2, AlertCircle, ArrowRight, ShieldCheck } from 'lucide-react';

interface Stage {
  name: string;
  stageNum: number;
  status: 'completed' | 'current' | 'predicted' | 'future';
  details?: string;
}

interface AttackProgressionTimelineProps {
  currentStageName?: string;
  predictedNextStageName?: string;
}

export const AttackProgressionTimeline: React.FC<AttackProgressionTimelineProps> = () => {
  const stages: Stage[] = [
    {
      name: 'Reconnaissance',
      stageNum: 1,
      status: 'completed',
      details: 'Port scanning & vulnerability fingerprinting completed'
    },
    {
      name: 'Repeated Login Attempts',
      stageNum: 2,
      status: 'current',
      details: '47 failed auth attempts detected in 90 seconds (ACTIVE)'
    },
    {
      name: 'Credential Compromise',
      stageNum: 3,
      status: 'predicted',
      details: 'Predicted next stage within 5–10 min if unmitigated'
    },
    {
      name: 'Privilege Escalation',
      stageNum: 4,
      status: 'future',
      details: 'Targeting sys_backup and root sudo access'
    },
    {
      name: 'Data Access / Exfiltration',
      stageNum: 5,
      status: 'future',
      details: 'Database read and bulk outbound dump'
    }
  ];

  return (
    <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl">
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
        <div>
          <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
            <span>Attack Progression Prediction Timeline</span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-800">
              AI FORECAST
            </span>
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Predictive modeling identifies current location in attack chain vs predicted next step
          </p>
        </div>
        <div className="flex items-center space-x-3 text-[11px] font-mono">
          <span className="flex items-center gap-1 text-rose-400 font-bold">
            <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" /> Current Stage
          </span>
          <span className="flex items-center gap-1 text-amber-400 font-bold">
            <span className="w-2 h-2 rounded-full bg-amber-500" /> Predicted Next
          </span>
        </div>
      </div>

      {/* Responsive Horizontal / Grid Timeline Pipeline */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-3 relative">
        {stages.map((stage, idx) => {
          const isCompleted = stage.status === 'completed';
          const isCurrent = stage.status === 'current';
          const isPredicted = stage.status === 'predicted';

          const cardStyles = isCurrent
            ? 'bg-gradient-to-b from-rose-950/80 to-slate-900 border-rose-500/80 shadow-rose-950/80 shadow-lg text-rose-200'
            : isPredicted
            ? 'bg-gradient-to-b from-amber-950/60 to-slate-900 border-amber-500/80 shadow-amber-950/50 shadow-md text-amber-200'
            : isCompleted
            ? 'bg-slate-950/80 border-slate-800 text-slate-400'
            : 'bg-slate-950/40 border-slate-800/40 text-slate-600 opacity-60';

          const badgeColor = isCurrent
            ? 'bg-rose-500 text-slate-950 font-black'
            : isPredicted
            ? 'bg-amber-500 text-slate-950 font-black animate-pulse'
            : isCompleted
            ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
            : 'bg-slate-800 text-slate-400';

          return (
            <div key={stage.stageNum} className="relative flex flex-col">
              <div className={`p-3.5 rounded-xl border ${cardStyles} flex-1 flex flex-col justify-between transition-all duration-300 relative`}>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className={`w-6 h-6 rounded-full text-xs flex items-center justify-center font-mono ${badgeColor}`}>
                      {isCompleted ? <CheckCircle2 className="w-3.5 h-3.5" /> : stage.stageNum}
                    </span>

                    {isCurrent && (
                      <span className="text-[9px] font-mono uppercase px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-400 border border-rose-500/40 font-bold">
                        ACTIVE NOW
                      </span>
                    )}

                    {isPredicted && (
                      <span className="text-[9px] font-mono uppercase px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-400 border border-amber-500/40 font-bold">
                        PREDICTED NEXT
                      </span>
                    )}
                  </div>

                  <h4 className={`text-xs font-bold ${isCurrent ? 'text-white' : isPredicted ? 'text-amber-200' : 'text-slate-300'}`}>
                    {stage.name}
                  </h4>
                  
                  {stage.details && (
                    <p className="text-[10px] text-slate-400 mt-1.5 leading-snug">
                      {stage.details}
                    </p>
                  )}
                </div>

                {/* Status Indicator */}
                <div className="mt-3 pt-2 border-t border-slate-800/60 text-[10px] font-mono flex items-center justify-between">
                  {isCompleted && <span className="text-emerald-400 flex items-center gap-1"><ShieldCheck className="w-3 h-3"/> Passed</span>}
                  {isCurrent && <span className="text-rose-400 flex items-center gap-1 font-bold"><AlertCircle className="w-3 h-3"/> High Risk</span>}
                  {isPredicted && <span className="text-amber-400 flex items-center gap-1 font-bold">5–10 min window</span>}
                  {stage.status === 'future' && <span className="text-slate-500">Inbound Threat Path</span>}
                </div>
              </div>

              {/* Arrow connector between stages */}
              {idx < stages.length - 1 && (
                <div className="hidden md:block absolute -right-3.5 top-1/2 -translate-y-1/2 z-10 text-slate-700">
                  <ArrowRight className="w-4 h-4 text-cyan-500/60" />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
