import React from 'react';
import { 
  ShieldCheck, 
  ShieldAlert, 
  CheckCircle2, 
  Zap, 
  TrendingDown, 
  Sliders,
  Lock
} from 'lucide-react';
import { useSecurity } from '../context/SecurityContext';
import { SeverityBadge, StatusBadge } from '../components/common/StatusBadge';

export const PreventionCenterView: React.FC = () => {
  const { 
    selectedThreat, 
    applyPrevention, 
    setNavigation,
    threats
  } = useSecurity();

  const threat = selectedThreat || threats[0];

  return (
    <div className="space-y-6 pb-12">
      {/* Page Title & Core Workflow Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950/90 to-slate-900 border border-indigo-500/40 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-950/90 border border-cyan-800 text-cyan-300 text-xs font-mono mb-2">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
              <span>CORE DIFFERENTIATING FEATURE</span>
            </div>
            <h1 className="text-xl lg:text-2xl font-black text-white tracking-tight">
              Predictive Prevention Center
            </h1>
            <p className="text-xs text-slate-300 mt-1">
              Active risk mitigation hub: Select and execute preventive security policies before attack escalation occurs.
            </p>
          </div>
        </div>

        {/* Workflow Banner Pipeline */}
        <div className="mt-6 pt-4 border-t border-slate-800/80 grid grid-cols-2 md:grid-cols-4 gap-3 text-center text-xs font-mono">
          <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-300">
            <span className="text-[10px] text-slate-500 block">STEP 1</span>
            <span className="font-bold text-cyan-400">1. THREAT DETECTED</span>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-300">
            <span className="text-[10px] text-slate-500 block">STEP 2</span>
            <span className="font-bold text-indigo-400">2. RISK ANALYZED</span>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-300">
            <span className="text-[10px] text-slate-500 block">STEP 3</span>
            <span className="font-bold text-amber-400">3. ATTACK PREDICTED</span>
          </div>
          <div className="p-2.5 rounded-xl bg-indigo-950/80 border border-indigo-800 text-indigo-200">
            <span className="text-[10px] text-indigo-400 block">STEP 4</span>
            <span className="font-extrabold text-emerald-400">4. PREVENTIVE ACTION</span>
          </div>
        </div>
      </div>

      {/* Target Threat Header Card */}
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start space-x-4">
          <div className={`p-3 rounded-2xl border ${
            threat.riskScore >= 80 ? 'bg-rose-950/80 border-rose-800 text-rose-400' : 'bg-emerald-950/80 border-emerald-800 text-emerald-400'
          }`}>
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-mono font-bold text-white text-sm">{threat.id}</span>
              <SeverityBadge severity={threat.severity} />
              <StatusBadge status={threat.status} />
            </div>
            <h2 className="text-base font-extrabold text-white mt-1">
              {threat.attackType} Threat Targeting {threat.targetDevice}
            </h2>
            <p className="text-xs text-slate-400 font-mono mt-0.5">
              Source IP: {threat.sourceIp} ({threat.sourceGeo}) • Predicted Impact: Account & Data Compromise
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-6 border-t md:border-t-0 border-slate-800 pt-3 md:pt-0">
          <div className="text-right font-mono">
            <div className="text-[10px] text-slate-500 uppercase">Current Risk Score</div>
            <div className={`text-2xl font-black ${threat.riskScore >= 80 ? 'text-rose-500' : 'text-emerald-400'}`}>
              {threat.riskScore}/100
            </div>
          </div>
        </div>
      </div>

      {/* Recommended Prevention Actions List */}
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl">
        <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-6">
          <div>
            <h2 className="text-base font-extrabold text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <span>Recommended AI Preventive Controls</span>
            </h2>
            <p className="text-xs text-slate-400">
              Select any action to execute instant risk reduction & update SOC containment status
            </p>
          </div>
          <span className="text-xs font-mono text-cyan-400 font-bold">
            {threat.recommendedActions.length} Recommended Actions
          </span>
        </div>

        <div className="space-y-4">
          {threat.recommendedActions.map((action, idx) => {
            const isApplied = action.applied;

            return (
              <div
                key={action.id}
                className={`p-5 rounded-2xl border transition-all duration-300 flex flex-col lg:flex-row lg:items-center justify-between gap-4 ${
                  isApplied
                    ? 'bg-slate-950/80 border-emerald-800/80 text-slate-300'
                    : 'bg-slate-950 border-slate-800 hover:border-cyan-500/50 text-slate-200'
                }`}
              >
                <div className="flex items-start space-x-4">
                  <div className={`w-8 h-8 rounded-xl font-mono font-bold text-xs flex items-center justify-center shrink-0 ${
                    isApplied ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' : 'bg-cyan-950 text-cyan-400 border border-cyan-800'
                  }`}>
                    {isApplied ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
                  </div>

                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className="text-sm font-bold text-white">{action.title}</h3>
                      {action.automatedAvailable && (
                        <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-800 font-bold">
                          AUTO-EXECUTE READY
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">{action.description}</p>
                    <p className="text-[11px] text-cyan-400 font-mono mt-1">Impact: {action.expectedImpact}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between lg:justify-end space-x-6 border-t lg:border-t-0 border-slate-800/80 pt-3 lg:pt-0">
                  {/* Expected Risk Reduction Display */}
                  <div className="text-left lg:text-right font-mono">
                    <div className="text-[10px] text-slate-500 uppercase">Expected Risk Reduction</div>
                    <div className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                      <TrendingDown className="w-3.5 h-3.5" />
                      <span>{action.riskReduction.from}% → {action.riskReduction.to}%</span>
                    </div>
                  </div>

                  {/* Apply Prevention Action Button */}
                  <button
                    onClick={() => applyPrevention(threat.id, action.id)}
                    disabled={isApplied}
                    className={`px-4 py-2.5 rounded-xl font-extrabold text-xs tracking-wide shadow-lg transition-all flex items-center space-x-2 shrink-0 ${
                      isApplied
                        ? 'bg-emerald-950 text-emerald-400 border border-emerald-800 cursor-default'
                        : 'bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 shadow-emerald-950 active:scale-95'
                    }`}
                  >
                    {isApplied ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>PREVENTION ACTIVE</span>
                      </>
                    ) : (
                      <>
                        <Zap className="w-4 h-4 fill-current" />
                        <span>[ APPLY PREVENTION ]</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recommended vs Manual Control Comparison Matrix */}
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl">
        <div className="pb-3 border-b border-slate-800 mb-4">
          <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
            <Sliders className="w-4 h-4 text-cyan-400" />
            <span>Automated vs Manual Prevention Policy Matrix</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
            <div className="font-bold text-cyan-400 text-sm mb-2 flex items-center gap-1.5">
              <Zap className="w-4 h-4" /> Automated Prevention Rules
            </div>
            <ul className="space-y-2 text-slate-300">
              <li className="flex items-center justify-between">
                <span>Perimeter IP Firewall Blacklist</span>
                <span className="text-emerald-400 font-bold">ACTIVE (0.4s response)</span>
              </li>
              <li className="flex items-center justify-between">
                <span>Auth Endpoint Rate Limiting</span>
                <span className="text-emerald-400 font-bold">ACTIVE (10 req/min)</span>
              </li>
              <li className="flex items-center justify-between">
                <span>Cloudflare Scrubbing Center</span>
                <span className="text-emerald-400 font-bold">STANDBY</span>
              </li>
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
            <div className="font-bold text-amber-400 text-sm mb-2 flex items-center gap-1.5">
              <Lock className="w-4 h-4" /> Manual Administrator Controls
            </div>
            <ul className="space-y-2 text-slate-300">
              <li className="flex items-center justify-between">
                <span>Targeted Account Lockout</span>
                <button 
                  onClick={() => applyPrevention(threat.id, threat.recommendedActions[3]?.id || 'act-4')}
                  className="px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-800 hover:bg-amber-900"
                >
                  Execute
                </button>
              </li>
              <li className="flex items-center justify-between">
                <span>Physical Subnet Isolation</span>
                <button 
                  onClick={() => setNavigation('incidents')}
                  className="px-2 py-0.5 rounded bg-slate-900 text-slate-300 border border-slate-700 hover:bg-slate-800"
                >
                  Review
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
